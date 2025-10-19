import { ReportesEventosDto } from "../../application/dto/ReportesEventos.dto";

export class ReportesEventosEntity {
    private constructor(
        public readonly id: number | undefined,
        public readonly nombre_evento: string,
        public readonly fecha_evento: Date,
        public readonly nro_asistentes: number,
        public readonly lugar: string,
        public readonly responsable: string,
        public readonly presupuesto: number,
        public readonly tipo_evento: string,
        public readonly resultado: string,
    ) { }

    public static crear({
        id,
        nombre_evento,
        fecha_evento,
        nro_asistentes,
        lugar,
        responsable,
        presupuesto,
        tipo_evento,
        resultado,
    }: ReportesEventosDto): ReportesEventosEntity {
        return new ReportesEventosEntity(
            id,
            nombre_evento,
            fecha_evento,
            nro_asistentes,
            lugar,
            responsable,
            presupuesto,
            tipo_evento,
            resultado,
        );
    }
}