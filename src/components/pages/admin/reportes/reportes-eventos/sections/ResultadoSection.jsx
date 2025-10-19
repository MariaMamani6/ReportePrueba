/* eslint-disable no-unused-vars */
import React, { useImperativeHandle } from 'react';
import { Form } from 'react-bootstrap';
import FormSectionCard from '../../../FormSectionCard';

const ResultadoSection = React.forwardRef(({ reporte }, ref) => {
    console.log("DATOS DESDE RESULTADO:", reporte);

    useImperativeHandle(ref, () => ({
        getResultado: () => {
            const valor = document.getElementById("resultado")?.value || '';
            return {
                resultado: valor
            };
        }
    }));

    return (
        <FormSectionCard title="RESULTADO DEL EVENTO">
            <Form>
                <Form.Group controlId="resultado">
                    <Form.Control
                        as="textarea"
                        rows={4}
                        placeholder="Describa los resultados y conclusiones del evento..."
                        defaultValue={reporte?.extra?.resultado ?? ''}
                    />
                </Form.Group>
            </Form>
        </FormSectionCard>
    );
});

export default ResultadoSection;