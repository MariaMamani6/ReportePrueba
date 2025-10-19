import {
    IsInt,
    IsOptional,
    IsString,
    IsDate,
    IsNumber,
    MaxLength,
    Min
} from "class-validator";
import { Type } from "class-transformer";

export class ReportesEventosDto {
    @IsOptional()
    @IsInt({ message: "El campo 'id' debe ser un número entero." })
    @Min(0, { message: "El ID no puede ser negativo." })
    id?: number | null;

    @IsOptional()
    @IsString({ message: "El campo 'nombre_evento' debe ser una cadena de texto." })
    @MaxLength(200, { message: "El campo 'nombre_evento' no puede exceder los 200 caracteres." })
    nombre_evento?: string | null;

    @IsOptional()
    @Type(() => Date)
    @IsDate({ message: "El campo 'fecha_evento' debe ser una fecha válida." })
    fecha_evento?: Date | null;

    @IsOptional()
    @IsInt({ message: "El campo 'nro_asistentes' debe ser un número entero." })
    @Min(0, { message: "El número de asistentes no puede ser negativo." })
    nro_asistentes?: number | null;

    @IsOptional()
    @IsString({ message: "El campo 'lugar' debe ser una cadena de texto." })
    @MaxLength(200, { message: "El campo 'lugar' no puede exceder los 200 caracteres." })
    lugar?: string | null;

    @IsOptional()
    @IsString({ message: "El campo 'responsable' debe ser una cadena de texto." })
    @MaxLength(150, { message: "El campo 'responsable' no puede exceder los 150 caracteres." })
    responsable?: string | null;

    @IsOptional()
    @IsNumber({}, { message: "El campo 'presupuesto' debe ser un número." })
    @Min(0, { message: "El presupuesto no puede ser negativo." })
    presupuesto?: number | null;

    @IsOptional()
    @IsString({ message: "El campo 'tipo_evento' debe ser una cadena de texto." })
    @MaxLength(100, { message: "El campo 'tipo_evento' no puede exceder los 100 caracteres." })
    tipo_evento?: string | null;

    @IsOptional()
    @IsString({ message: "El campo 'resultado' debe ser una cadena de texto." })
    resultado?: string | null;
}