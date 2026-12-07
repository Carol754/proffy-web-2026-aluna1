import { useNavigate } from "react-router";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import rocketIcon from "../../assets/rocket.svg";
import { InputCustom } from "../../components/input-custom";
import { TextArea } from "../../components/text-area";
import { Select } from "../../components/select";
import { FieldError } from "../../components/field-error";
import { PageHeader } from "../../components/page-header";
import { FormFooter } from "../../components/form-footer";
import { ScheduleFields } from "../../components/schedule-fields";
import { maskPhone } from "../../lib/mask-phone";
import {
  SUBJECT_OPTIONS,
  TEACHER_IDENTITY,
  teacherFormSchema,
  saveTeacher,
  type TeacherFormData,
} from "../../lib/teacher";

export function TeacherForms() {
  const navigate = useNavigate();

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TeacherFormData>({
    resolver: zodResolver(teacherFormSchema),
    mode: "onChange",
    defaultValues: {
      whatsapp: "",
      biography: "",
      subject: "",
      cost: "",
      schedule: [{ week_day: "", from: "", to: "" }],
    },
  });

  const { fields: scheduleItems, append, remove } = useFieldArray({
    control,
    name: "schedule",
  });

  function addNewScheduleItem() {
    append({ week_day: "", from: "", to: "" });
  }

  function handleCreateClass(data: TeacherFormData) {
    saveTeacher({
      name: TEACHER_IDENTITY.name,
      surname: TEACHER_IDENTITY.surname,
      email: TEACHER_IDENTITY.email,
      ...data,
    });
    navigate("/give-classes/register-completed");
  }

  return (
    <div className="w-full items-center flex flex-col align-top bg-background antialiased overflow-x-hidden">
      <PageHeader title="Dar aulas" />

      <div className="w-full flex flex-col items-center bg-purple h-[352px]">
        <div className="flex w-full justify-between items-center max-w-4xl mt-[64px] px-4">
          <h1 className="font-archivo-bold text-4xl text-white">
            Que incrível que você<br />quer dar aulas.
          </h1>
        </div>
        <div className="flex justify-between items-center w-full max-w-4xl mt-[24px] px-4">
          <h2 className="font-poppins-regular text-base text-text-purple-base">
            O primeiro passo, é preencher esse<br /> formulário de inscrição.
          </h2>
          <div className="flex flex-row gap-4 items-center">
            <img src={rocketIcon} alt="Foguete" className="w-8 h-8" />
            <span className="font-poppins-regular text-sm text-text-purple-base">
              Preparare-se!<br />vai ser o máximo.
            </span>
          </div>
        </div>
      </div>

      <main className="flex flex-col w-full max-w-4xl justify-center bg-white border border-gray-lines-in-white rounded-lg -mt-[3.2rem] overflow-hidden pt-16 mb-16 shadow-sm">
        <form onSubmit={handleSubmit(handleCreateClass)} noValidate>
          {/* Seus dados */}
          <fieldset className="flex flex-col items-center mx-16">
            <legend className="flex w-full items-center justify-between pb-10 mb-10 font-archivo-semibold text-2xl text-text-title border-b border-gray-lines-in-white">
              Seus dados
            </legend>

            <div className="flex flex-row w-full justify-between items-center">
              <div className="flex items-center">
                <img
                  className="w-[5rem] h-[5rem] rounded-full"
                  src={TEACHER_IDENTITY.avatarUrl}
                  alt={`${TEACHER_IDENTITY.name} ${TEACHER_IDENTITY.surname}`}
                />
                <strong className="font-archivo-semibold text-2xl text-text-title block ms-6">
                  {TEACHER_IDENTITY.name} {TEACHER_IDENTITY.surname}
                </strong>
              </div>

              <div className="flex flex-col w-72">
                <InputCustom
                  name="whatsapp"
                  label="Whatsapp"
                  placeholder="( ) _____-____"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  inputMode="tel"
                  maxLength={15}
                  mask={maskPhone}
                  register={register}
                  error={errors.whatsapp}
                />
                <FieldError message={errors.whatsapp?.message} />
              </div>
            </div>

            <div className="flex flex-col w-full max-w-full mt-8">
              <TextArea
                name="biography"
                label="Biografia"
                labelColor="text-text-complement"
                bgColor="bg-white-shape"
                maxLength={300}
                spanLabel="(Máximo 300 caracteres)"
                register={register}
                error={errors.biography}
              />
              <FieldError message={errors.biography?.message} />
            </div>
          </fieldset>

          {/* Sobre a aula */}
          <fieldset className="flex flex-col items-center justify-between mx-16 mt-16">
            <legend className="flex w-full items-center justify-between pb-6 font-archivo-semibold text-2xl text-text-title border-b border-gray-lines-in-white">
              Sobre a aula
            </legend>
            <div className="grid grid-cols-5 w-full gap-8">
              <div className="flex flex-col w-full mt-8 col-span-3">
                <Select
                  name="subject"
                  label="Matéria"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  optionDefault="Selecione qual você quer ensinar"
                  options={SUBJECT_OPTIONS}
                  register={register}
                  error={errors.subject}
                />
                <FieldError message={errors.subject?.message} />
              </div>

              <div className="flex flex-col w-full mt-8 col-span-2">
                <InputCustom
                  name="cost"
                  label="Custo da sua hora por aula"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  placeholder="R$"
                  type="number"
                  min="0.01"
                  step="0.01"
                  register={register}
                  error={errors.cost}
                />
                <FieldError message={errors.cost?.message} />
              </div>
            </div>
          </fieldset>

          <ScheduleFields
            items={scheduleItems}
            register={register}
            errors={errors}
            onAdd={addNewScheduleItem}
            onRemove={remove}
          />

          <FormFooter />
        </form>
      </main>
    </div>
  );
}