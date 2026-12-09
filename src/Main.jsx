
"use client";

import {
  COMPETENCY_GROUP_LABELS,
  COMPETENCY_LABELS,
  CV_DATA,
} from "./data";

export default function Main() {
  const whatsappNumber = CV_DATA.telefono.replace(/\D/g, "");

  const competencyGroups = Object.entries(CV_DATA.competencias)
    .map(([group, categories]) => ({
      group,
      categories: Object.entries(categories).filter(
        ([, items]) => Array.isArray(items) && items.length > 0
      ),
    }))
    .filter(({ categories }) => categories.length > 0);

  const hasExperience = CV_DATA.experienciaProfesional.some(
    (item) => item.puesto || item.explicacion || item.duracion
  );

  const education = CV_DATA.educacion || [];

  const hasEducation = education.some(
    (item) =>
      item.titulo ||
      item.institucion ||
      item.estado ||
      item.fecha ||
      item.descripcion
  );

  return (
    <main className="min-h-screen w-full bg-[#edf0f3] px-3 py-8 print:bg-white print:p-0">
      <div className="mx-auto flex w-full max-w-[210mm] flex-col gap-8 print:gap-0">

        {/* PRESENTACIÓN */}

        <article className="flex min-h-[297mm] w-full flex-col bg-white px-[9mm] py-[12mm] shadow-lg sm:px-[16mm] sm:py-[16mm] print:min-h-0 print:w-[210mm] print:break-after-page print:shadow-none">
          <header className="mb-6">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#202b38] sm:text-4xl">
              {CV_DATA.nombre}
            </h1>

            <p className="mt-2 text-sm font-semibold tracking-wide text-[#526b83]">
              {CV_DATA.profesion}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748b]">
              {CV_DATA.ubicacion && (
                <span>{CV_DATA.ubicacion}</span>
              )}

              {CV_DATA.email && (
                <>
                  {CV_DATA.ubicacion && <span>·</span>}

                  <a
                    href={`mailto:${CV_DATA.email}`}
                    className="hover:text-[#263545] hover:underline"
                  >
                    {CV_DATA.email}
                  </a>
                </>
              )}

              {CV_DATA.telefono && (
                <>
                  <span>·</span>

                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#263545] hover:underline"
                  >
                    {CV_DATA.telefono}
                  </a>
                </>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#526b83]">
              {CV_DATA.portfolio && (
                <a
                  href={CV_DATA.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all hover:underline"
                >
                  {CV_DATA.portfolio}
                </a>
              )}

              {CV_DATA.github && (
                <a
                  href={CV_DATA.github}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all hover:underline"
                >
                  {CV_DATA.github}
                </a>
              )}

              {CV_DATA.linkedin && (
                <a
                  href={CV_DATA.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all hover:underline"
                >
                  {CV_DATA.linkedin}
                </a>
              )}
            </div>
          </header>

          <div className="mb-6 h-[2px] w-full bg-[#526b83]" />

          {CV_DATA.perfilProfesional && (
            <section className="break-inside-avoid">
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wide text-[#263545]">
                Perfil profesional
              </h2>

              <p className="text-sm leading-relaxed text-[#596575]">
                {CV_DATA.perfilProfesional}
              </p>
            </section>
          )}
        </article>

        {/* COMPETENCIAS TÉCNICAS */}

        {competencyGroups.length > 0 && (
          <article className="min-h-[297mm] w-full bg-white px-[9mm] py-[12mm] shadow-lg sm:px-[16mm] sm:py-[16mm] print:min-h-0 print:w-[210mm] print:break-before-page print:shadow-none">
            <h2 className="text-sm font-bold uppercase tracking-wide text-[#263545]">
              Competencias técnicas
            </h2>

            <p className="mb-4 mt-1 text-xs text-[#84909b]">
              Tecnologías, herramientas y entornos de desarrollo
            </p>

            <div className="flex flex-col gap-4">
              {competencyGroups.map(({ group, categories }, groupIndex) => (
                <div
                  key={group}
                  className={`break-inside-avoid ${
                    groupIndex > 0
                      ? "border-t border-[#d8dee5] pt-4"
                      : ""
                  }`}
                >
                  <h3 className="mb-3 text-base font-semibold tracking-wide text-[#526b83]">
                    {COMPETENCY_GROUP_LABELS[group] || group}
                  </h3>

                  <div className="flex flex-col gap-3">
                    {categories.map(([category, items], categoryIndex) => (
                      <div
                        key={category}
                        className={`break-inside-avoid ${
                          categoryIndex < categories.length - 1
                            ? "border-b border-[#e5e9ed] pb-3"
                            : ""
                        }`}
                      >
                        <h4 className="mb-1 text-sm font-semibold text-[#263545]">
                          {COMPETENCY_LABELS[category] || category}
                        </h4>

                        <p className="text-sm leading-relaxed text-[#596575]">
                          {items.join(" · ")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        )}

        {/* EXPERIENCIA PROFESIONAL */}

        {hasExperience && (
          <article className="min-h-[297mm] w-full bg-white px-[9mm] py-[12mm] shadow-lg sm:px-[16mm] sm:py-[16mm] print:min-h-0 print:w-[210mm] print:break-before-page print:shadow-none">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#263545]">
              Experiencia profesional
            </h2>

<div className="flex flex-col gap-5">
  {CV_DATA.experienciaProfesional.map((experience, index) => {
    if (
      !experience.puesto &&
      !experience.explicacion &&
      !experience.duracion
    ) {
      return null;
    }

    return (
      <div
        key={index}
        className={`break-inside-avoid ${
          index < CV_DATA.experienciaProfesional.length - 1
            ? "border-b border-[#e5e9ed] pb-5"
            : ""
        }`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-sm font-semibold text-[#526b83]">
            {experience.puesto}
          </h3>

          <span className="text-xs text-[#84909b]">
            {experience.duracion}
          </span>
        </div>

        {experience.explicacion && (
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#596575]">
            {experience.explicacion}
          </p>
        )}
      </div>
    );
  })}
</div>
          </article>
        )}

        {/* EDUCACIÓN */}

        {hasEducation && (
          <article className="min-h-[297mm] w-full bg-white px-[9mm] py-[12mm] shadow-lg sm:px-[16mm] sm:py-[16mm] print:min-h-0 print:w-[210mm] print:break-before-page print:shadow-none">
            <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#263545]">
              Educación
            </h2>

   <div className="flex flex-col gap-4">
  {education.map((item, index) => {
    if (
      !item.titulo &&
      !item.institucion &&
      !item.estado &&
      !item.fecha &&
      !item.descripcion
    ) {
      return null;
    }

    return (
      <div
        key={index}
        className={`break-inside-avoid ${
          index < education.length - 1
            ? "border-b border-[#e5e9ed] pb-4"
            : ""
        }`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-sm font-semibold text-[#526b83]">
            {item.titulo}
          </h3>

          <span className="text-xs text-[#84909b]">
            {item.fecha}
          </span>
        </div>

        {item.institucion && (
          <p className="mt-1 text-sm font-medium text-[#263545]">
            {item.institucion}
          </p>
        )}

        {item.estado && (
          <p className="mt-1 text-xs text-[#84909b]">
            {item.estado}
          </p>
        )}

        {item.descripcion && (
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#596575]">
            {item.descripcion}
          </p>
        )}
      </div>
    );
  })}
</div>
          </article>
        )}

      </div>
    </main>
  );
}
