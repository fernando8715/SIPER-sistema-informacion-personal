import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Mail, Phone, MapPin, FileText, Save, ArrowLeft } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { CustomTitle } from "@/components/CustomTitle";

const employeeSchema = z.object({
  grado: z.string().min(1, "Seleccione un grado"),
  arma: z.string().min(1, "Seleccione un arma"),
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  cedula: z.number().min(6, "El documento de identificacion es invalido"),
  rh: z.string().min(2, "El RH es invalido"),
  phone: z.string().min(10, "Ingrese un teléfono válido"),
  address: z.string().min(5, "Ingrese una dirección válida"),
  emailPersonal: z.string().email("Ingrese un email válido"),
  emailWork: z.string().email("Ingrese un email válido"),
  // Información Familiar
  fatherName: z.string().optional(),
  fatherPhone: z.string().optional(),
  motherName: z.string().optional(),
  motherPhone: z.string().optional(),
  spouseName: z.string().optional(),
  spousePhone: z.string().optional(),
  childrenCount: z.string().optional(),
  childrenNames: z.string().optional(),
  notes: z.string().optional(),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;


const grados = [
  "GR",
  "CR",
  "TC",
  "MY",
  "CT",
  "TE",
  "ST",
  "SM",
  "SP",
  "SV",
  "SS",
  "CP",
  "CS",
  "C3",
  "SLP",
  "SL18",
  "SL12",
];

const armas = [
  "INF",
  "CAB",
  "ART",
  "ING",
  "COM",
  "INT",
  "AVI",
  "LOG",
  "FES",
];


export const RegistroNuevoEmpleado = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<EmployeeFormData>();

  const onSubmit = async (data: EmployeeFormData) => {
    setIsSubmitting(true);
    // Simular guardado
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Employee data:", data);

    // toast({
    //   title: "Empleado registrado",
    //   description: `${data.firstName} ${data.lastName} ha sido agregado exitosamente.`,
    // });
    setIsSubmitting(false);
    navigate("/empleados");
  };

  return (
    <div className="mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4 cursor-pointer"
        >
          <ArrowLeft size={20} />
          <span>Volver</span>
        </button>

        <CustomTitle title="Nuevo Empleado" subtitle="Complete el formulario para registrar un nuevo empleado" />
      </div>


      {/* Información Personal */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="bg-card rounded-xl border border-border p-6 shadow-soft">
          <h2 className="text-lg font-semibold text-card-foreground mb-6 flex items-center gap-2">
            <User className="text-primary" size={20} />
            Información Personal
          </h2>

          <div className="grid grid-flow-col gap-4 mb-6 justify-between">
            <div className="space-y-2">
              <Label>Grado *</Label>
              <Select onValueChange={(value) => setValue("grado", value)}>
                <SelectTrigger className="w-24 h-9 text-sm">
                  <SelectValue placeholder="Grado" />
                </SelectTrigger>
                <SelectContent>
                  {grados.map((grado) => (
                    <SelectItem key={grado} value={grado}>
                      {grado}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.grado && (
                <p className="text-xs text-destructive">
                  {errors.grado.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Arma *</Label>
              <Select onValueChange={(value) => setValue("arma", value)}>
                <SelectTrigger className="w-24 h-9 text-sm">
                  <SelectValue placeholder="Arma" />
                </SelectTrigger>
                <SelectContent>
                  {armas.map((arma) => (
                    <SelectItem key={arma} value={arma}>
                      {arma}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.arma && (
                <p className="text-xs text-destructive">
                  {errors.arma.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="firstName">Nombres *</Label>
              <Input
                id="firstName"
                placeholder="Nombres"
                className="w-60 h-9 text-sm"
                {...register("firstName")}
              />
              {errors.firstName && (
                <p className="text-xs text-destructive">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Apellidos *</Label>
              <Input
                id="lastName"
                placeholder="Apellidos"
                className="w-60 h-9 text-sm"
                {...register("lastName")}
              />
              {errors.lastName && (
                <p className="text-xs text-destructive">
                  {errors.lastName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cedula">Cedula *</Label>
              <Input
                id="cedula"
                placeholder="Cedula"
                className="w-36 h-9 text-sm"
                {...register("cedula")}
              />
              {errors.cedula && (
                <p className="text-xs text-destructive">
                  {errors.cedula.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="rh">RH *</Label>
              <Input
                id="rh"
                placeholder="RH"
                className="w-16 h-9 text-sm"
                {...register("rh")}
              />
              {errors.rh && (
                <p className="text-xs text-destructive">
                  {errors.rh.message}
                </p>
              )}
            </div>

          </div>



          <div className="grid grid-flow-col gap-4 mb-6 justify-between">

            <div className="space-y-2">
              <Label htmlFor="address">Dirección *</Label>
              <div className="w-64 relative">
                <MapPin
                  className="absolute left-3 top-3 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="address"
                  placeholder="Calle Principal #123, Col. Centro"
                  className="pl-10"
                  {...register("address")}
                />
              </div>
              {errors.address && (
                <p className="text-sm text-destructive">
                  {errors.address.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Celular *</Label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="phone"
                  placeholder="301XXXXXXX"
                  className="w-40 pl-10"
                  {...register("phone")}
                />
              </div>
              {errors.phone && (
                <p className="text-sm text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>


            <div className="space-y-2 col-start-1 col-end-3">
              <Label htmlFor="emailPersonal">Email personal *</Label>
              <div className="w-64 relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="emailPersonal"
                  type="email"
                  placeholder="correo@gmail.com"
                  className="pl-10"
                  {...register("emailPersonal")}
                />
              </div>
              {errors.emailPersonal && (
                <p className="text-sm text-destructive">
                  {errors.emailPersonal.message}
                </p>
              )}
            </div>



            <div className="space-y-2 col-start-3 col-end-5">
              <Label htmlFor="emailWork">Email institucional *</Label>
              <div className="w-64 relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="emailWork"
                  type="email"
                  placeholder="correo@ejercito.mil.co"
                  className="pl-10"
                  {...register("emailWork")}
                />
              </div>
              {errors.emailWork && (
                <p className="text-sm text-destructive">
                  {errors.emailWork.message}
                </p>
              )}
            </div>
          </div>

        </div>

        {/* Información Familiar */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-soft">
          <h2 className="text-lg font-semibold text-card-foreground mb-6 flex items-center gap-2">
            <User className="text-primary" size={20} />
            Información Familiar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Padre */}
            <div className="space-y-2">
              <Label htmlFor="fatherName">Nombre del Padre</Label>
              <Input
                id="fatherName"
                placeholder="Nombre completo del padre"
                {...register("fatherName")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fatherPhone">Teléfono del Padre</Label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="fatherPhone"
                  placeholder="+52 555 123 4567"
                  className="pl-10"
                  {...register("fatherPhone")}
                />
              </div>
            </div>

            {/* Madre */}
            <div className="space-y-2">
              <Label htmlFor="motherName">Nombre de la Madre</Label>
              <Input
                id="motherName"
                placeholder="Nombre completo de la madre"
                {...register("motherName")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="motherPhone">Teléfono de la Madre</Label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="motherPhone"
                  placeholder="+52 555 123 4567"
                  className="pl-10"
                  {...register("motherPhone")}
                />
              </div>
            </div>

            {/* Esposa */}
            <div className="space-y-2">
              <Label htmlFor="spouseName">Nombre del Cónyuge</Label>
              <Input
                id="spouseName"
                placeholder="Nombre completo del cónyuge"
                {...register("spouseName")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="spousePhone">Teléfono del Cónyuge</Label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <Input
                  id="spousePhone"
                  placeholder="+52 555 123 4567"
                  className="pl-10"
                  {...register("spousePhone")}
                />
              </div>
            </div>

            {/* Hijos */}
            <div className="space-y-2">
              <Label htmlFor="childrenCount">Número de Hijos</Label>
              <Input
                id="childrenCount"
                type="number"
                placeholder="0"
                {...register("childrenCount")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="childrenNames">Nombres de los Hijos</Label>
              <Input
                id="childrenNames"
                placeholder="Juan, María, Pedro..."
                {...register("childrenNames")}
              />
            </div>
          </div>
        </div>

        {/* Notas Adicionales */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-soft">
          <h2 className="text-lg font-semibold text-card-foreground mb-6 flex items-center gap-2">
            <FileText className="text-primary" size={20} />
            Notas Adicionales
          </h2>
          <div className="space-y-2">
            <Label htmlFor="notes">Observaciones</Label>
            <Textarea
              id="notes"
              placeholder="Ingrese cualquier información adicional sobre el empleado..."
              rows={4}
              {...register("notes")}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="order-2 sm:order-1 cursor-pointer"
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="order-1 sm:order-2 gap-2 cursor-pointer"
          >
            <Save size={18} />
            {isSubmitting ? "Guardando..." : "Guardar Empleado"}
          </Button>
        </div>
      </form>
    </div>
  );
}
