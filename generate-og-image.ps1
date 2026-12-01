Add-Type -AssemblyName System.Drawing

$outputPath = "C:\Demo\AUS\public\og-image.jpg"
$coverPath = "C:\Demo\AUS\public\images\aus-couverture.jpg"
$logoPath = "C:\Demo\AUS\public\logo.png"
$w = 1200
$h = 630

$bmp = New-Object System.Drawing.Bitmap($w, $h)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

# 1. Fond dégradé bleu nuit AUS
$rectFull = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
$cDarkNavy = [System.Drawing.Color]::FromArgb(6, 21, 45)
$cAusBlue = [System.Drawing.Color]::FromArgb(18, 75, 156)
$gradBg = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rectFull,
    $cDarkNavy,
    $cAusBlue,
    [System.Drawing.Drawing2D.LinearGradientMode]::Horizontal
)
$g.FillRectangle($gradBg, $rectFull)

# 2. Dessiner la vraie photo de couverture du groupe AUS à droite (X: 490 -> 1200)
if (Test-Path $coverPath) {
    $coverImg = [System.Drawing.Image]::FromFile($coverPath)
    $destRect = New-Object System.Drawing.Rectangle(470, 10, 730, 515)
    $g.DrawImage($coverImg, $destRect)
    $coverImg.Dispose()

    # Fondu progressif doux entre le bloc texte bleu à gauche et la photo de groupe à droite
    $fadeRect = New-Object System.Drawing.Rectangle(468, 10, 220, 515)
    $gradFade = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        $fadeRect,
        [System.Drawing.Color]::FromArgb(255, 9, 32, 70),
        [System.Drawing.Color]::FromArgb(0, 9, 32, 70),
        [System.Drawing.Drawing2D.LinearGradientMode]::Horizontal
    )
    $g.FillRectangle($gradFade, $fadeRect)
}

# Panneau gauche uni jusqu'à X=475 pour une lisibilité parfaite du titre
$rectLeftSolid = New-Object System.Drawing.Rectangle(0, 10, 475, 515)
$brushLeftSolid = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 9, 32, 70))
$g.FillRectangle($brushLeftSolid, $rectLeftSolid)

# 3. Ruban supérieur quadricolore AUS (Bleu, Rouge, Orange, Vert)
$cRed = [System.Drawing.Color]::FromArgb(220, 38, 38)
$cOrange = [System.Drawing.Color]::FromArgb(234, 88, 12)
$cGreen = [System.Drawing.Color]::FromArgb(22, 163, 74)

$brushBlue = New-Object System.Drawing.SolidBrush($cAusBlue)
$brushRed = New-Object System.Drawing.SolidBrush($cRed)
$brushOrange = New-Object System.Drawing.SolidBrush($cOrange)
$brushGreen = New-Object System.Drawing.SolidBrush($cGreen)
$brushWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)

$g.FillRectangle($brushBlue, 0, 0, 300, 10)
$g.FillRectangle($brushRed, 300, 0, 300, 10)
$g.FillRectangle($brushOrange, 600, 0, 300, 10)
$g.FillRectangle($brushGreen, 900, 0, 300, 10)

# 4. Logo officiel AUS en haut à gauche
if (Test-Path $logoPath) {
    $logoImg = [System.Drawing.Image]::FromFile($logoPath)
    $g.FillEllipse($brushWhite, 55, 48, 108, 108)
    $g.DrawImage($logoImg, 63, 56, 92, 92)
    $logoImg.Dispose()
}

# Badge territorial à côté du logo
$fontBadge = New-Object System.Drawing.Font("Arial", 11, [System.Drawing.FontStyle]::Bold)
$brushBadgeText = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(110, 231, 183))
$g.DrawString("BAS$([char]0x00C9)E DANS LA BANLIEUE", $fontBadge, $brushBadgeText, 180, 78)
$brushSubBadge = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(203, 213, 225))
$g.DrawString("S$([char]0x00C9)N$([char]0x00C9)GAL  $([char]0x2022)  #AUSenAction", $fontBadge, $brushSubBadge, 180, 102)

# 5. Titre principal & Devise à gauche
$fontAcronym = New-Object System.Drawing.Font("Arial", 44, [System.Drawing.FontStyle]::Bold)
$g.DrawString("AUS", $fontAcronym, $brushWhite, 52, 175)

$fontFullName = New-Object System.Drawing.Font("Arial", 19, [System.Drawing.FontStyle]::Bold)
$brushFullName = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(241, 245, 249))
$rectTitle = New-Object System.Drawing.RectangleF(55, 242, 430, 68)
$g.DrawString("Association pour l'Unit$([char]0x00E9) et la Solidarit$([char]0x00E9)", $fontFullName, $brushFullName, $rectTitle)

# Ligne d'accentuation orange/verte
$g.FillRectangle($brushOrange, 55, 316, 110, 5)
$g.FillRectangle($brushGreen, 172, 316, 65, 5)

$fontSlogan = New-Object System.Drawing.Font("Arial", 16, [System.Drawing.FontStyle]::Italic)
$brushSlogan = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(254, 240, 138))
$g.DrawString("$([char]0x00AB) Unis pour un impact durable $([char]0x00BB)", $fontSlogan, $brushSlogan, 55, 336)

$fontDesc = New-Object System.Drawing.Font("Arial", 13, [System.Drawing.FontStyle]::Regular)
$brushDesc = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(203, 213, 225))
$rectDesc = New-Object System.Drawing.RectangleF(55, 380, 420, 110)
$g.DrawString("Consultations m$([char]0x00E9)dicales 100% gratuites, dons de m$([char]0x00E9)dicaments, pr$([char]0x00E9)vention scolaire dans les $([char]0x00E9)coles et daaras, panels citoyens et engagement b$([char]0x00E9)n$([char]0x00E9)vole.", $fontDesc, $brushDesc, $rectDesc)

# 6. Bandeau inférieur officiel (Y: 525 -> 630)
$rectBottom = New-Object System.Drawing.Rectangle(0, 525, $w, 105)
$brushBottom = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 4, 15, 33))
$g.FillRectangle($brushBottom, $rectBottom)

$penBottomLine = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(70, 255, 255, 255), 1)
$g.DrawLine($penBottomLine, 0, 525, $w, 525)

$fontFootBold = New-Object System.Drawing.Font("Arial", 14, [System.Drawing.FontStyle]::Bold)
$fontFootSub = New-Object System.Drawing.Font("Arial", 11, [System.Drawing.FontStyle]::Regular)
$brushFootSub = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(148, 163, 184))

$g.DrawString("associationpourluniteetlasolidarite.com", $fontFootBold, $brushWhite, 55, 550)
$g.DrawString("Email : ausyeumbeulnord@gmail.com", $fontFootSub, $brushFootSub, 55, 578)

$g.DrawString("Contacts : 76 293 77 54 / 77 157 67 55", $fontFootBold, $brushWhite, 560, 550)
$g.DrawString("Sant$([char]0x00E9) gratuite  $([char]0x2022)  Jeunesse  $([char]0x2022)  Citoyennet$([char]0x00E9)  $([char]0x2022)  Solidarit$([char]0x00E9)", $fontFootSub, $brushFootSub, 560, 578)

$sfPill = New-Object System.Drawing.StringFormat
$sfPill.Alignment = [System.Drawing.StringAlignment]::Center
$sfPill.LineAlignment = [System.Drawing.StringAlignment]::Center
$rectWebPill = New-Object System.Drawing.Rectangle(975, 548, 175, 46)
$g.FillRectangle($brushOrange, $rectWebPill)
$fontWeb = New-Object System.Drawing.Font("Arial", 12, [System.Drawing.FontStyle]::Bold)
$g.DrawString("AUS EN ACTION", $fontWeb, $brushWhite, 1062, 571, $sfPill)

# Sauvegarde JPEG haute qualité
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]95)

$bmp.Save($outputPath, $codec, $encoderParams)

$g.Dispose()
$bmp.Dispose()

Write-Output "OG_IMAGE_GENERATED_SUCCESSFULLY: $outputPath"
