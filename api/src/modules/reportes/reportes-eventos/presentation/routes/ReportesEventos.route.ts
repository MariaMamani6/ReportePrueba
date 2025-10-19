import { container } from "../../../../../dependencias/Container";
import { ListQueryDto } from "../../../../../dtos/listQuery.dto";
import { validateQueryMiddleware } from "../../../../../middlewares/queryValidation.middleware";
import { validateBodyMiddleware } from "../../../../../middlewares/validation.middleware";
import { createAuthHandler } from "../../../../../utils/protectedRouteHandler";
import { ReportesEventosDto } from "../../application/dto/ReportesEventos.dto";
import { ReportesEventosController } from "../controllers/ReportesEventos.controller";

export const getListarReportesEventos = createAuthHandler(
    (req, ctx, jwt) =>
        container.resolve(ReportesEventosController).list(req.validatedQuery, jwt?.data),
    {
        validateFn: (req) => validateQueryMiddleware(ListQueryDto, req),
    }
);

export const saveReporteEventos = createAuthHandler(
    (req, ctx, jwt) =>
        container.resolve(ReportesEventosController).save(req, jwt?.data),
    {
        validateFn: (req) => validateBodyMiddleware(ReportesEventosDto, req),
    }
);

export const getReporteEventosById = createAuthHandler(
    (req, ctx, jwt) =>
        container.resolve(ReportesEventosController).listById(Number(req.params.id)),
    {
    }
);