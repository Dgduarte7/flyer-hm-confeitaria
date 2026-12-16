# sheet.ps1 — junta as imagens preview-*.png (geradas por "render.js preview") numa
# folha de contato 4x2 para conferir a animação de uma vez. Uso: .\sheet.ps1 folha.png
# Usa System.Drawing do .NET (já vem no Windows). Apaga as prévias no final.
param($out)
Add-Type -AssemblyName System.Drawing
$files = Get-ChildItem preview-*.png | Sort-Object { [double]($_.BaseName -replace 'preview-|s','') }
$w=360;$h=640; $sheet=New-Object System.Drawing.Bitmap ($w*4),($h*2); $g=[System.Drawing.Graphics]::FromImage($sheet); $g.Clear([System.Drawing.Color]::Gray); $k=0
foreach($f in $files){ $im=[System.Drawing.Image]::FromFile($f.FullName); $g.DrawImage($im,($k%4)*$w,[math]::Floor($k/4)*$h,$w,$h); $g.DrawString($f.BaseName,(New-Object System.Drawing.Font 'Arial',16),[System.Drawing.Brushes]::Lime,($k%4)*$w+4,[math]::Floor($k/4)*$h+4); $im.Dispose(); $k++ }
$sheet.Save($out); $g.Dispose(); $sheet.Dispose(); $files | Remove-Item
