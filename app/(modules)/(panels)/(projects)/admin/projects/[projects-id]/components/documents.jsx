import {
  IconFileDescription,
  IconFileDownload,
} from "@tabler/icons-react";

function FileList({ files = [] }) {
  if (files.length === 0) {
    return (
      <p className="secondary-text-color txt-size-normal">
        فایلی ثبت نشده است.
      </p>
    );
  }

  return (
    <div className="d-flex flex-column gap-3">
      {files.map((file) => (
        <div
          key={file.id}
          className="document-item d-flex align-items-center primary-border-right justify-content-space-between bg-card-color shadow-light radius-all-normal px-4 py-2"
        >
          <div className="d-flex align-items-center gap-3">
            <div className="document-icon d-flex justify-content-center align-items-center text-color bg-primary-light-color radius-all-small">
              <IconFileDescription size={28} stroke={1.2} />
            </div>

            <div className="document-details d-flex flex-column gap-2">
              <strong className="txt-size-normal font-weight-medium text-color">
                {file.name}
              </strong>

              {file.description && (
                <span className="txt-size-subtitle secondary-text-color">
                  {file.description}
                </span>
              )}
            </div>
          </div>

          <a
            href={file.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-color d-flex align-items-center"
            download
          >
            <IconFileDownload stroke={1.2} size={24} />
          </a>
        </div>
      ))}
    </div>
  );
}

export default function Documents({ files = [] }) {
  const documents = files.filter(
    (file) => file.type === "DOCUMENT"
  );

  const media = files.filter((file) =>
    ["FEATURED_IMAGE", "GALLERY", "VIDEO"].includes(file.type)
  );

  return (
    <div className="d-flex flex-column shadow-light radius-all-normal bg-card-color gap-4 p-5">
      <h3 className="txt-size-title title-text-color font-weight-semi-bold gradient-light-primary radius-all-normal primary-border-right px-3 py-3">
        اسناد و تصاویر
      </h3>

      <div className="d-flex flex-column gap-3">
        <h4 className="txt-size-subtitle title-text-color">
          مستندات طرح
        </h4>

        <FileList files={documents} />
      </div>

      <div className="d-flex flex-column gap-3">
        <h4 className="txt-size-subtitle title-text-color">
          تصاویر و ویدئوها
        </h4>

        <FileList files={media} />
      </div>
    </div>
  );
}