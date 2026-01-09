type TextInputProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

export default function TextInput({ label, value, onChange, placeholder }: TextInputProps) {
  return (
    <div className="flex flex-col">
      <label className="">URL</label>
      <input
        type="text"
        placeholder='url'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="p-2 border-b"
      />
    </div>
  );
}

