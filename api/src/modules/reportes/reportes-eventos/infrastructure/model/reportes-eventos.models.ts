import { Entity, PrimaryGeneratedColumn, Column, BaseEntity } from "typeorm";

@Entity({ name: "reportes_eventos" })
export class ReportesEventosModel extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 200, nullable: true })
    nombre_evento: string;

    @Column({ type: "date", nullable: true })
    fecha_evento: Date;

    @Column({ type: "int", nullable: true })
    nro_asistentes: number;

    @Column({ type: "varchar", length: 200, nullable: true })
    lugar: string;

    @Column({ type: "varchar", length: 150, nullable: true })
    responsable: string;

    @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
    presupuesto: number;

    @Column({ type: "varchar", length: 100, nullable: true })
    tipo_evento: string;

    @Column({ type: "text", nullable: true })
    resultado: string;
}