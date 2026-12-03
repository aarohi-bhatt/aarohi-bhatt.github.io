export interface Project {
  title: string;
  summary: string;
  tags?: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageCaption?: string;
  codeUrl?: string;
}

export const projectData: Project[] = [
  {
    title: "CT body composition",
    summary:
      "A PyTorch pipeline that segments CT slices into subcutaneous fat, skeletal muscle, abdominal cavity, thoracic cavity, mediastinum and bone, then measures each tissue's area (cm²) and density (HU) across the scan. On a held-out test set of 9 public SAROS scans, Dice ranges from 0.93 (bone) to 0.99 (thoracic cavity), with a mean of 0.96 across the six structures. Muscle area is within 0.5 cm² of the reference on average, and visceral fat area within 6%. The next step is to follow these measurements across a patient's serial scans.",
    tags: ["PyTorch", "U-Net", "CT", "body composition"],
    imageUrl: "/images/projects/ct-body-composition.png",
    imageAlt:
      "An abdominal CT slice next to the model's segmentation of fat, muscle and abdominal cavity",
    imageCaption:
      "Held-out test slice: CT (left) and model segmentation (right). Orange: subcutaneous fat, green: muscle, red: abdominal cavity. Data: SAROS, The Cancer Imaging Archive.",
    codeUrl: "https://github.com/aarohi-bhatt/ct-body-composition",
  },
];
