import { FindManyOptions } from "typeorm";
import { ReportesEventosEntity } from "../entities/reportes-eventos.entity";
import { ReportesEventosModel } from "../../infrastructure/model/reportes-eventos.models";

export interface IReportesEventosRepository {
    findById(id: number): Promise<ReportesEventosEntity | null>;

    save(reporte: ReportesEventosEntity): Promise<ReportesEventosEntity>;

    findAndCount(options: FindManyOptions<ReportesEventosModel>): Promise<[ReportesEventosEntity[], number]>;

    findAll(): Promise<ReportesEventosEntity[]>;
}