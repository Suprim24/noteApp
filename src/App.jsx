import React, { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);
  // yo bujnu parxa
  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, detail });

    setTask(copyTask);
    setTitle("");
    setDetail("");
  };

  const changeTittle = (e) => {
    setTitle(e.target.value);
  };

  const changeDetail = (e) => {
    setDetail(e.target.value);
  };
  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1);
    setTask(copyTask);
  };
  return (
    <div className="h-screen  grid  lg:grid-cols-2 ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="bg-zinc-800 p-3 lg:p-10 flex flex-col items-center gap-4 "
      >
        <h1 className="text-white text-2xl uppercase text-center tracking-wide font-bold lg:text-4xl">
          Add Notes
        </h1>
        {/* first input */}
        <input
          onChange={changeTittle}
          className="bg-[#f6f9d8] rounded px-3 w-60  lg:w-98 py-2 lg:px-4 lg:py-2 outline-none mt-5  "
          placeholder="Enter Note Tittle"
          type="text"
          name=""
          value={title}
          id=""
        />
        {/* description input */}
        <textarea
          onChange={changeDetail}
          value={detail}
          className="bg-[#f6f9d8] h-18 px-3 py-2 rounded w-60 lg:w-98 lg:px-4 lg:py-2 lg:h-80 outline-none  "
          placeholder="Enter  Note Description"
          name=""
          id=""
        ></textarea>
        <button className="bg-[#f6f9d8] px-3  w-60 lg:w-98 lg:px-4 py-2 mb-3 rounded  active:bg-gray-200 ">
          Add Notes
        </button>
      </form>
      <div
        className="bg-zinc-800 border-t-2 lg:p-10  items-center border-white lg:border-l-2 lg:border-t-0 flex flex-col gap-4 overflow-x-auto "
        id="p2"
      >
        <h1 className="text-white text-2xl uppercase   tracking-wide mt-5 lg:mt-0 font-bold lg:text-4xl">
          Recent Notes
        </h1>
        <div className="flex  h-full flex-wrap  justify-evenly ">
          {/* map starts */}
          {task.map((e, idx) => {
            return (
              <div className="bg-cover p-9 relative items-center bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] h-50 w-33 m-5 lg:will-change-contents rounded-2xl lg:w-43 mt-5">
                <h1 className="absolute top-9 font-bold uppercase" key={idx}>
                  {e.title}
                </h1>
                <p
                  className="absolute top-19 font-semibold text-gray-400"
                  key={idx}
                >
                  {e.detail}
                </p>
                <button
                  className="absolute top-35 text-white lg:left-9 active:bg-red-600 text-center lg:w-40 lg:rounded-r-2xl  bg-red-700 left-5 lg rounded py-1 px-1 "
                  onClick={() => {
                    deleteNote(idx);
                  }}
                >
                  Delete Note
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
