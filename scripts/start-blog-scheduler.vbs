' Starts the weekly blog scheduler hidden at logon.
Set sh = CreateObject("WScript.Shell")
sh.CurrentDirectory = "C:\Users\ethan\ethan-web-design"
sh.Run "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""C:\Users\ethan\ethan-web-design\scripts\blog-service.ps1""", 0, False
