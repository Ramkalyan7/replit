import React, { useState } from "react";
import axios from "axios";

const InitProject = () => {
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [techStack, setTechStack] = useState("");

  const StartProject = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:3000/project", {
      projectName,
      projectDescription,
      techStack,
    });
    console.log(res.data);
  };

  return (
    <>
      <form action="" className="w-3xl p-10" onSubmit={StartProject}>
        <div className="my-5">
          <label
            htmlFor="title"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Project Name
          </label>
          <input
            type="text"
            id="title"
            value={projectName}
            onChange={(e) => {
              setProjectName(e.target.value);
            }}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-2.5 py-2 shadow-xs placeholder:text-body"
            placeholder=""
            required
          />
        </div>

        <div className="my-5">
          <label
            htmlFor="description"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Description
          </label>
          <textarea
            id="description"
            rows={4}
            value={projectDescription}
            onChange={(e) => {
              setProjectDescription(e.target.value);
            }}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body"
            placeholder=""
          ></textarea>
        </div>

        <div>
          <label
            htmlFor="countries"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Select Tech Stack
          </label>
          <select
            id="countries"
            className="block w-full px-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
            onChange={(e) => {
              setTechStack(e.target.value);
            }}
            required
          >
            <option selected value={""}>
              Select
            </option>
            <option value="REACT">React</option>
            <option value="NODE">Node.js</option>
          </select>
        </div>

        <div>
          <button
            type="submit"
            className="text-white bg-linear-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-linear-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-base text-sm px-4 py-2 my-5 text-center leading-5 rounded-md"
          >
            Start Project
          </button>
        </div>
      </form>
    </>
  );
};

export default InitProject;
