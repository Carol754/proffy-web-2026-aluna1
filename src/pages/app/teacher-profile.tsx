import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
  teacherProfileSchema,
  getInitialProfile,
  saveTeacher,
  type TeacherProfileData,
} from "../../lib/teacher";

export function TeacherProfile() {
  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<TeacherProfileData>({
    resolver: zodResolver(teacherProfileSchema),
    mode: "onChange",
    defaultValues: getInitialProfile(),
  });

  const { fields: scheduleItems, append, remove } = useFieldArray({
    control,
    name: "schedule",
  });

  const [name, surname, subject] = watch(["name", "surname", "subject"]);

  function addNewScheduleItem() {
    append({ week_day: "", from: "", to: "" });
  }

  function handleSaveProfile(data: TeacherProfileData) {
    saveTeacher(data);
    alert("Perfil atualizado com sucesso!");
  }

  return (
    <div className="w-full items-center flex flex-col align-top bg-background antialiased overflow-x-hidden min-h-screen">
      <PageHeader title="Meu perfil" />

      {/* Destaque do usuário */}
      <div className="w-full flex flex-col items-center justify-center bg-purple h-[352px]">
        <div className="relative">
          <img
            className="w-[120px] h-[120px] rounded-full object-cover"
            src={TEACHER_IDENTITY.avatarUrl}
            alt={`${name} ${surname}`}
          />
          <label className="absolute bottom-0 right-0 bg-green hover:bg-green-dark w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition">
            <input type="file" accept="image/*" className="hidden" />
            <span className="text-white text-xl">📷</span>
          </label>
        </div>
        <strong className="font-archivo-bold text-2xl text-white mt-4">
          {name} {surname}
        </strong>
        <span className="font-poppins-regular text-base text-text-purple-base mt-1">
          {subject}
        </span>
      </div>

      <main className="flex flex-col w-full max-w-4xl justify-center bg-white border border-gray-lines-in-white rounded-lg -mt-[3.2rem] overflow-hidden pt-16 mb-16 shadow-sm">
        <form onSubmit={handleSubmit(handleSaveProfile)} noValidate>
          {/* Seus dados */}
          <fieldset className="flex flex-col items-center mx-16">
            <legend className="flex w-full items-center justify-between pb-10 mb-10 font-archivo-semibold text-2xl text-text-title border-b border-gray-lines-in-white">
              Seus dados
            </legend>

            <div className="grid grid-cols-2 w-full gap-8 mb-8">
              <div className="flex flex-col">
                <InputCustom
                  name="name"
                  label="Nome"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  register={register}
                  error={errors.name}
                />
                <FieldError message={errors.name?.message} />
              </div>
              <div className="flex flex-col">
                <InputCustom
                  name="surname"
                  label="Sobrenome"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  register={register}
                  error={errors.surname}
                />
                <FieldError message={errors.surname?.message} />
              </div>
            </div>

            <div className="grid grid-cols-2 w-full gap-8 mb-8">
              <div className="flex flex-col">
                <InputCustom
                  name="email"
                  label="E-mail"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  type="email"
                  register={register}
                  error={errors.email}
                />
                <FieldError message={errors.email?.message} />
              </div>
              <div className="flex flex-col">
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

            <div className="flex flex-col w-full max-w-full">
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