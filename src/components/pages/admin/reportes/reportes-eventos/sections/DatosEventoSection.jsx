/* eslint-disable no-unused-vars */
import React, { useImperativeHandle } from 'react';
import { Form, Row, Col } from 'react-bootstrap';
import FormSectionCard from '../../../FormSectionCard';

const DatosEventoSection = React.forwardRef(({ reporte }, ref) => {
    console.log("DATOS DESDE EVENTO:", reporte);

    useImperativeHandle(ref, () => ({
        getDatosEvento: () => {
            return {
                nombre_evento: document.getElementById("nombre_evento")?.value || '',
                fecha_evento: document.getElementById("fecha_evento")?.value || null,
                tipo_evento: document.getElementById("tipo_evento")?.value || '',
                lugar: document.getElementById("lugar")?.value || '',
                nro_asistentes: parseInt(document.getElementById("nro_asistentes")?.value) || 0,
                presupuesto: parseFloat(document.getElementById("presupuesto")?.value) || 0,
                responsable: document.getElementById("responsable")?.value || '',
            };
        }
    }));

    return (
        <FormSectionCard title="DATOS DEL EVENTO">
            <Form>
                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="nombre_evento">
                            <Form.Label>Nombre del Evento</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese nombre del evento"
                                defaultValue={reporte?.extra?.nombre_evento ?? ''}
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="fecha_evento">
                            <Form.Label>Fecha del Evento</Form.Label>
                            <Form.Control
                                type="date"
                                defaultValue={reporte?.extra?.fecha_evento ?? ''}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={6}>
                        <Form.Group controlId="tipo_evento">
                            <Form.Label>Tipo de Evento</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ej: Conferencia, Taller, Retiro"
                                defaultValue={reporte?.extra?.tipo_evento ?? ''}
                            />
                        </Form.Group>
                    </Col>
                    <Col md={6}>
                        <Form.Group controlId="lugar">
                            <Form.Label>Lugar</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ingrese el lugar"
                                defaultValue={reporte?.extra?.lugar ?? ''}
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col md={4}>
                        <Form.Group controlId="nro_asistentes">
                            <Form.Label>Número de Asistentes</Form.Label>
                            <Form.Control
                                type="number"
                                min="0"
                                defaultValue={reporte?.extra?.nro_asistentes ?? 0}
                            />
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="presupuesto">
                            <Form.Label>Presupuesto (S/.)</Form.Label>
                            <Form.Control
                                type="number"
                                step="0.01"
                                min="0"
                                defaultValue={reporte?.extra?.presupuesto ?? 0}
                            />
                        </Form.Group>
                    </Col>
                    <Col md={4}>
                        <Form.Group controlId="responsable">
                            <Form.Label>Responsable</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Nombre del responsable"
                                defaultValue={reporte?.extra?.responsable ?? ''}
                            />
                        </Form.Group>
                    </Col>
                </Row>
            </Form>
        </FormSectionCard>
    );
});

export default DatosEventoSection;