
/**
 * Service to export the editor canvas to a high-quality PDF.
 * Uses html2canvas for rasterizing the DOM and jsPDF for document generation.
 */

export const exportToPDF = async (filename: string) => {
  const editorElement = document.querySelector('.editor-container') as HTMLElement;
  if (!editorElement) return;

  // Add temporary class to hide UI elements
  document.body.classList.add('pdf-exporting');

  try {
    // We capture the canvas with a high scale for "High Quality"
    // @ts-ignore - Global html2canvas from script tag
    const canvas = await html2canvas(editorElement, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData = canvas.toDataURL('image/png');
    
    // Determine dimensions
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    // @ts-ignore - Global jspdf from script tag
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(`${filename || 'Bandish'}.pdf`);
  } catch (error) {
    console.error("PDF Export failed:", error);
    alert("An error occurred during PDF export.");
  } finally {
    document.body.classList.remove('pdf-exporting');
  }
};
