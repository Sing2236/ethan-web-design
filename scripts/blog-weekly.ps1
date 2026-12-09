$ErrorActionPreference = 'Stop'
Set-Location 'C:\Users\ethan\ethan-web-design'
$env:OLLAMA_HOST = '127.0.0.1:8080'
node scripts/blog-generate.mjs --publish
if ($LASTEXITCODE -ne 0) { throw "Blog generation failed." }
git add content/blog public/blog
git commit -m "Publish weekly blog post"
git push origin main
