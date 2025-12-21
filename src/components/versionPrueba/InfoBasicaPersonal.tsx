import '../styles/InfoBasicaPersonal.css'

export const InfoBasicaPersonal = () => {
    return (
        <form>
            <fieldset>
                <legend>Información basica del empleado</legend>
                <div >
                    <label htmlFor="cedula">
                        Cedula:
                        <input type="number" name="cedula" id="cedula" />
                    </label>
                    <label htmlFor="estado">
                        Estado del empleado
                        <input type="text" name="estado" id="estado" />
                    </label>
                    <label htmlFor="situacion">
                        Situación
                        <input type="text" name="situacion" id="situacion" />
                    </label>
                    <label htmlFor="siglaUnidad">
                        Unidad:
                        <input type="text" name="siglaUnidad" id="siglaUnidad" />
                    </label>
                </div>

                <div className='datos-personales'>
                    <label htmlFor="grado">
                        Grado
                        <input type="text" name="grado" id="grado" />
                    </label>
                    <label htmlFor="arma">
                        Arma
                        <input type="text" name="arma" id="arma" />
                    </label>
                    <label htmlFor="Apellidos">
                        Apellidos
                        <input type="text" name="apellidos" id="apellidos" />
                    </label>
                    <label htmlFor="nombres">
                        Nombres
                        <input type="text" name="nombres" id="nombres" />
                    </label>
                </div>
            </fieldset>
        </form>
    )
}
