import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { InputCustom } from "./input-custom";
import { Select } from "./select";
import { FieldError } from "./field-error";
import { WEEK_DAY_OPTIONS } from "../lib/teacher";

type ScheduleFieldError = { message?: string };

type ScheduleItemErrors = {
  week_day?: ScheduleFieldError;
  from?: ScheduleFieldError;
  to?: ScheduleFieldError;
};

type ScheduleFieldsProps = {
  items: { id: string }[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: FieldErrors<any>;
  onAdd: () => void;
  onRemove: (index: number) => void;
};

export function ScheduleFields({ items, register, errors, onAdd, onRemove }: ScheduleFieldsProps) {
  const scheduleErrors = (errors.schedule ?? []) as unknown as (ScheduleItemErrors | undefined)[];

  return (
    <fieldset className="flex flex-col items-center justify-between mx-16 mt-16">
      <legend className="flex w-full items-center justify-between pb-6 font-archivo-semibold text-2xl text-text-title border-b border-gray-lines-in-white">
        Horários disponíveis
        <button
          type="button"
          className="text-base text-purple cursor-pointer hover:text-dark-purple transition"
          onClick={onAdd}
        >
          + Novo horário
        </button>
      </legend>

      {items.map((item, index) => {
        const itemErrors = scheduleErrors[index];

        return (
          <div key={item.id} className="w-full">
            <div className="grid grid-cols-4 w-full gap-8 mb-4">
              <div className="flex flex-col mt-8 col-span-2">
                <Select
                  name={`schedule.${index}.week_day`}
                  label="Dia da semana"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  optionDefault="Selecione o dia"
                  options={WEEK_DAY_OPTIONS}
                  register={register}
                  error={itemErrors?.week_day}
                />
                <FieldError message={itemErrors?.week_day?.message} />
              </div>

              <div className="flex flex-col w-full mt-8 col-span-1">
                <InputCustom
                  name={`schedule.${index}.from`}
                  label="Das"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  type="time"
                  register={register}
                  error={itemErrors?.from}
                />
                <FieldError message={itemErrors?.from?.message} />
              </div>

              <div className="flex flex-col w-full mt-8 col-span-1">
                <InputCustom
                  name={`schedule.${index}.to`}
                  label="Até"
                  labelColor="text-text-complement"
                  bgColor="bg-white-shape"
                  type="time"
                  register={register}
                  error={itemErrors?.to}
                />
                <FieldError message={itemErrors?.to?.message} />
              </div>
            </div>

            <div className="flex items-center w-full gap-8 pb-8">
              {items.length > 1 ? (
                <>
                  <span className="flex-1 border-t border-gray-lines-in-white" />
                  <button
                    type="button"
                    className="font-archivo-semibold text-base text-red-500 cursor-pointer hover:text-red-600 transition"
                    onClick={() => onRemove(index)}
                  >
                    Excluir horário
                  </button>
                  <span className="flex-1 border-t border-gray-lines-in-white" />
                </>
              ) : (
                <span className="w-full border-t border-gray-lines-in-white" />
              )}
            </div>
          </div>
        );
      })}
    </fieldset>
  );
}