interface Props {
    parentesco: string
}


export const DatosFamiliar = ({ parentesco }: Props) => {
    return (
        <div>
            <div>
                <h2>{parentesco}</h2>
                <legend>
                    Nombres:
                    <input type="text" />
                </legend>
                <legend>
                    Apellidos:
                    <input type="text" />
                </legend>
                <legend>
                    Tipo de documento:
                    <select name="tipoDocumento" id="">
                        <option value="cedula">Cedula</option>
                        <option value="ti">Tarjeta de identidad</option>
                        <option value="registro_civil">Registro civil</option>
                        <option value="pasaporte">Pasaporte</option>
                    </select>
                </legend>
                <legend>
                    No. documento:
                    <input type="number" />
                </legend>
                <legend>
                    Dirección:
                    <input type="number" />
                </legend>
                <legend>
                    Telefono:
                    <input type="number" />
                </legend>
                <legend>
                    Vive:
                    <select name="estado" id="estado">
                        <option value="si">Si</option>
                        <option value="no">No</option>
                    </select>
                </legend>
            </div>
        </div>
    )
}
