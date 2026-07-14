import { useState } from 'react';
import data from './folderData.js';
import './App.css';

const Accordian = () => {
  const [nData] = useState(data);
  const [selected, setSelected] = useState(null);
  const [multiple, setMultiple] = useState([]);
  const [enableMultiSelect, setEnableMultiSelect] = useState(false);

  const handleSingleSelect = (id) => {
    setSelected(selected === id ? null : id);
  };

  const handleMultiSelect = (id) => {
    let cpyMultiple = [...multiple];
    let findIndex = cpyMultiple.indexOf(id);
    if (findIndex === -1) cpyMultiple.push(id);
    else cpyMultiple.splice(findIndex, 1);
    setMultiple(cpyMultiple);
  };

  return (
    <div className="accordian__container">
      <button
        className="accordian__btn"
        onClick={() => {
          setEnableMultiSelect(!enableMultiSelect);
          setMultiple([]);
          setSelected(null);
        }}
      >
        {enableMultiSelect ? "Enable Single Select" : "Enable Multi Select"}
      </button>

      <div className="accordian">
        {nData && nData.length
          ? nData.map((item) => (
              <div className="accordian__item" key={item.id}>
                <div
                  className="accordian__question"
                  onClick={
                    enableMultiSelect
                      ? () => handleMultiSelect(item.id)
                      : () => handleSingleSelect(item.id)
                  }
                >
                  <span>{item.question}</span>
                  <span>+</span>
                </div>
                {(enableMultiSelect
                  ? multiple.includes(item.id)
                  : selected === item.id) && (
                  <div className="accordian__answer">{item.answer}</div>
                )}
              </div>
            ))
          : null}
      </div>
    </div>
  );
};

export default Accordian;