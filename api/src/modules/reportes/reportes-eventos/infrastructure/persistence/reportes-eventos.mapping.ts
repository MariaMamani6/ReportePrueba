import { ReportesEventosEntity } from "../../domain/entities/reportes-eventos.entity";
import { ReportesEventosModel } from "../model/reportes-eventos.models";

export class ReportesEventosMapping {
    public static toEntity(model: ReportesEventosModel): ReportesEventosEntity {
        if (!model) {
            throw new Error("Modelo no puede ser nulo");
        }

        return ReportesEventosEntity.crear({
            id: model.id,
            nombre_evento: model.nombre_evento,
            fecha_evento: model.fecha_evento,
            nro_asistentes: model.nro_asistentes,
            lugar: model.lugar,
            responsable: model.responsable,
            presupuesto: model.presupuesto,
            tipo_evento: model.tipo_evento,
            resultado: model.resultado,
        });
    }

    public static toModel(entity: ReportesEventosEntity): ReportesEventosModel {
        if (!entity) {
            throw new Error("Entidad no puede ser nula");
        }

        const model = new ReportesEventosModel();
        model.id = entity.id;
        model.nombre_evento = entity.nombre_evento;
        model.fecha_evento = entity.fecha_evento;
        model.nro_asistentes = entity.nro_asistentes;
        model.lugar = entity.lugar;
        model.responsable = entity.responsable;
        model.presupuesto = entity.presupuesto;
        model.tipo_evento = entity.tipo_evento;
        model.resultado = entity.resultado;

        return model;
    }
}