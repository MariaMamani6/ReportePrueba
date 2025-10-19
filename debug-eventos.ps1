Write-Host "🔍 DEBUG - Verificando módulo de eventos" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

Write-Host "`n1️⃣ Verificando imports en Reportes.service.ts..." -ForegroundColor Yellow
Select-String -Path "api/src/modules/reportes/reportes/application/services/Reportes.service.ts" -Pattern "ReportesEventosModel"

Write-Host "`n2️⃣ Verificando caso 10 en dynamicTypeMap..." -ForegroundColor Yellow
Select-String -Path "api/src/modules/reportes/reportes/application/services/Reportes.service.ts" -Pattern "10:" -Context 2

Write-Host "`n3️⃣ Verificando modelo existe..." -ForegroundColor Yellow
Get-ChildItem "api/src/modules/reportes/reportes-eventos/infrastructure/model/" -ErrorAction SilentlyContinue

Write-Host "`n4️⃣ Verificando DTO..." -ForegroundColor Yellow
Select-String -Path "api/src/modules/reportes/reportes/application/dto/Reportes.dto.ts" -Pattern "reportesEventos"

Write-Host "`n5️⃣ Verificando entities..." -ForegroundColor Yellow
Select-String -Path "api/src/models/entities/entities_reportes.ts" -Pattern "ReportesEventosModel"

Write-Host "`n6️⃣ Verificando dependencias..." -ForegroundColor Yellow
Select-String -Path "api/src/dependencies/reportes.dependencies.ts" -Pattern "ReportesEventos"

Write-Host "`n7️⃣ Verificando compilado existe..." -ForegroundColor Yellow
Get-ChildItem "api/dist/src/modules/reportes/reportes-eventos" -ErrorAction SilentlyContinue

Write-Host "`n8️⃣ Verificando Reportes.service.js compilado..." -ForegroundColor Yellow
if (Test-Path "api/dist/src/modules/reportes/reportes/application/services/Reportes.service.js") {
    $lastCompile = (Get-Item "api/dist/src/modules/reportes/reportes/application/services/Reportes.service.js").LastWriteTime
    Write-Host "Última compilación: $lastCompile" -ForegroundColor Green
} else {
    Write-Host "❌ NO EXISTE el archivo compilado" -ForegroundColor Red
}

Write-Host "`n✅ Verificación completa" -ForegroundColor Green