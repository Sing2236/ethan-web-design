# Weekly blog scheduler that needs no admin rights.
# Runs in the background (launched at logon by HDD-Blog-Scheduler.vbs) and
# publishes a post whenever the newest post is more than 7 days old.
Set-Location 'C:\Users\ethan\ethan-web-design'

$log = 'scripts\blog-service.log'
function Write-Log([string]$message) {
    Add-Content -Path $log -Value ("{0} {1}" -f (Get-Date).ToString("o"), $message) -Encoding utf8
}

$already = Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -match 'blog-service\.ps1' -and $_.ProcessId -ne $PID }
if ($already) { exit }

Write-Log "blog scheduler starting (pid $PID)"

while ($true) {
    try {
        $posts = Get-ChildItem 'content\blog' -Filter '*.json' -ErrorAction SilentlyContinue |
            Where-Object { $_.Name -ne 'index.json' } |
            Sort-Object LastWriteTime -Descending
        $latest = if ($posts) { ($posts | Select-Object -First 1).LastWriteTime } else { $null }

        if (-not $latest -or $latest -lt (Get-Date).AddDays(-7)) {
            Write-Log "newest post is $latest; running weekly publish"
            & powershell.exe -NoProfile -ExecutionPolicy Bypass -File 'scripts\blog-weekly.ps1' *>> $log
            Write-Log "blog-weekly exited with $LASTEXITCODE"
        }
    } catch {
        Write-Log "scheduler error: $_"
    }
    Start-Sleep -Seconds 3600
}
