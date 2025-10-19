import "reflect-metadata";
import { injectable, inject } from "tsyringe";
import { FindManyOptions } from "typeorm";
import { validate } from "class-validator";
import { IReportesEventosRepository } from "../../domain/repositories/IReportesEventos.repository";
import { ReportesEventosEntity } from "../../domain/entities/reportes-eventos.entity";
import { ReportesEventosDto } from "../dto/ReportesEventos.dto";
import { ConflictError, NotFoundError } from "../../../../../errors/custom.errors";
import { ReportesEventosModel } from "../../infrastructure/model/reportes-eventos.models";

@injectable()
export class ReportesEventosService {
    constructor(
        @inject('IReportesEventosRepository') private repository: IReportesEventosRepository,
    ) { }

    public async list(options: FindManyOptions<ReportesEventosModel>): Promise<[ReportesEventosEntity[], number]> {
        return await this.repository.findAndCount(options);
    }

    public async listAll(): Promise<ReportesEventosEntity[]> {
        return await this.repository.findAll();
    }

    public async getById(id: number): Promise<ReportesEventosEntity> {
        const entity = await this.repository.findById(id);
        if (!entity) {
            throw new NotFoundError(`Reporte Evento con ID ${id} no encontrado`);
        }
        return entity;
    }

    public async create(dto: ReportesEventosDto): Promise<ReportesEventosEntity> {
        await this.validateDto(dto);
        const newEntity = ReportesEventosEntity.crear(dto);
        return await this.repository.save(newEntity);
    }

    public async update(id: number, dto: ReportesEventosDto): Promise<ReportesEventosEntity> {
        await this.validateDto(dto);
        const existing = await this.getById(id);
        const updatedEntity = ReportesEventosEntity.crear({ ...existing, ...dto, id });
        return await this.repository.save(updatedEntity);
    }

    private async validateDto(dto: ReportesEventosDto): Promise<void> {
        const errors = await validate(dto);
        if (errors.length > 0) {
            const errorMessages = errors.map(e => Object.values(e.constraints || {})).flat();
            throw new ConflictError(`Datos inválidos: ${errorMessages.join(', ')}`);
        }
    }
}