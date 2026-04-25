import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { query } = await request.json();

    // Mock response - in a real app, this would call your RAG system
    const mockAnswer = `Based on medical knowledge, regarding "${query}": 

This is a mock response from the medical RAG system. In a real implementation, this would provide evidence-based answers sourced from medical literature. 

Please consult with healthcare professionals for medical advice.`;
    const mockSources = [
      "Mayo Clinic - Disease Reference",
      "PubMed Central - Medical Research",
      "World Health Organization - Health Topics",
      "MedlinePlus - Medical Encyclopedia"
    ];

    return NextResponse.json({ answer: mockAnswer, sources: mockSources });
  } catch (error) {
    console.error("Error in API route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}