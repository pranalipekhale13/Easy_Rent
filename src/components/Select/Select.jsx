import "./Select.css";

function Select({value, onChange, options, label}) {
const usedOptionValues = [];

    return (
        <select className="select" value={value} onChange={onChange}>
            <option value="">Select {label}</option>
            {options.map((option) => {
                if (usedOptionValues.includes(option) || !option) return null;
                usedOptionValues.push(option);
                return (
                    <option key={option} value={option}>
                        {option}
                    </option>
                );
            })}
        </select>
    );
}

export default Select;