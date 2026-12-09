# Registers the Friday morning blog generator. Run once in PowerShell:
#   powershell -ExecutionPolicy Bypass -File scripts\install-blog-task.ps1
$action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument '-NoProfile -ExecutionPolicy Bypass -File "C:\Users\ethan\ethan-web-design\scripts\blog-weekly.ps1"'
$trigger = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Friday -At 9am
Register-ScheduledTask -TaskName 'HDD Weekly Blog' -Action $action -Trigger $trigger -Description 'Generate and publish the Huynh Digital DFW Friday blog post.'
