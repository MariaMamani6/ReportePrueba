import { FindManyOptions, Repository } from "typeorm";
import { AppDataSource } from "../../../../../db";
import { ReportesEventosMapping } from "../persistence/reportes-eventos.mapping";
import { IReportesEventosRepository } from "../../domain/repositories/IReportesEventos.repository";
import { ReportesEventosEntity } from "../../domain/entities/reportes-eventos.entity";
import { ReportesEventosModel } from "../model/reportes-eventos.models";

export class ReportesEventosRepository implements IReportesEventosRepository {
    private readonly ormRepository: Repository<ReportesEventosModel>;

    constructor() {
        this.ormRepository = AppDataSource.getRepository(ReportesEventosModel);
    }

    async findAll(): Promise<ReportesEventosEntity[]> {
        const find = await this.ormRepository.find({
        });
        return find.map(ReportesEventosMapping.toEntity);
    }

    async findById(id: number): Promise<ReportesEventosEntity | null> {
        const model = await this.ormRepository.findOne({
            where: { id },
        });
        return model ? ReportesEventosMapping.toEntity(model) : null;
    }

    async save(reporte: ReportesEventosEntity): Promise<ReportesEventosEntity> {
        const model = ReportesEventosMapping.toModel(reporte);
        try {
            const savedModel = await this.ormRepository.save(model);
            return ReportesEventosMapping.toEntity(savedModel);
        } catch (error) {
            throw error;
        }
    }

    async findAndCount(options?: FindManyOptions<ReportesEventosModel>): Promise<[ReportesEventosEntity[], number]> {
        const [models, count] = await this.ormRepository.findAndCount({
            ...options,
        });
        const entities = models.map(ReportesEventosMapping.toEntity);
        return [entities, count];
    }
}