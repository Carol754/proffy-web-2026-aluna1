import attentionIcon from "../assets/attention.svg";

export function FormFooter() {
  return (
    <div className="flex w-full px-16 mt-10 bg-white-shape items-center justify-between py-8 border-t border-gray-lines-in-white">
      <div className="flex gap-4 items-center">
        <img src={attentionIcon} alt="Aviso importante" className="w-8 h-8" />
        <p className="font-poppins-regular text-xs text-purple items-center">
          Importante!<br />
          <span className="font-poppins-regular text-xs text-text-complement">
            Preencha todos os dados corretamente.
          </span>
        </p>
      </div>
      <button
        type="submit"
        className="flex gap-4 items-center bg-green hover:bg-green-dark cursor-pointer transition py-4 px-10 rounded-lg font-archivo-semibold text-base text-white"
      >
        Salvar cadastro
      </button>
    </div>
  );
}