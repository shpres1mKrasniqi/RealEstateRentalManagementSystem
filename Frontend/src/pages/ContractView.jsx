import React, { useState, useEffect } from 'react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';

const ContractView = ({ contractId }) => {
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Nëse contractId mungon → merre kontratën automatikisht
    if (!contractId) {
      fetchMyContract();
    } else {
      fetchContract(contractId);
    }
  }, [contractId]);

  const fetchMyContract = async () => {
    try {
      const response = await fetch('/api/contract/my-contracts', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!response.ok) return;

      const contracts = await response.json();

      if (contracts.length > 0) {
        const myContract = contracts[0];
        fetchContract(myContract.id);
      }
    } catch (error) {
      console.error("Error fetching my contracts:", error);
    }
  };

  const fetchContract = async (id) => {
    try {
      const response = await fetch(`/api/contract/${id}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const contractData = await response.json();
        setContract(contractData);
      }
    } catch (error) {
      console.error('Error fetching contract:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = async () => {
    const element = document.querySelector(".contract-content");
    if (!element) return alert("Nuk u gjet kontrata për PDF!");

    try {
      const dataUrl = await toPng(element, {
        cacheBust: true,
        backgroundColor: '#ffffff',
        quality: 1.0
      });

      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(dataUrl);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Kontrata_Qirase_${contract.contractNumber}.pdf`);
    } catch (error) {
      console.error("Gabim gjatë gjenerimit të PDF:", error);
    }
  };

  const printContract = () => {
    window.print();
  };

  if (loading) return <div>Loading...</div>;
  if (!contract) return <div>Asnjë kontratë nuk u gjet</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* Titulli */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Kontrata e Qirasë
          </h1>
          <p className="text-gray-600">Kontrata u gjenerua automatikisht nga sistemi</p>
        </div>

        {/* BODY */}
        <div className="bg-white shadow-xl rounded-lg overflow-hidden print:shadow-none">

          <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">KONTRATË QIRAJE BANESE</h2>
            <p className="text-blue-100">Nr. i Kontratës: {contract.contractNumber}</p>
            <p className="text-blue-100">Data e Gjenerimit: {new Date(contract.createdAt).toLocaleDateString('sq-AL')}</p>
          </div>

          <div className="contract-content p-8 space-y-6">
            {/* Këtu vazhdon përmbajtja e kontratës siç e kishe */}
          </div>

          {/* Butonat */}
          <div className="bg-gray-50 px-8 py-6 border-t border-gray-200 flex flex-wrap justify-center gap-4 print:hidden">
            <button
              onClick={printContract}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
            >
              Printo
            </button>

            <button
              onClick={downloadPDF}
              className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition duration-200"
            >
              Shkarko PDF
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContractView;
