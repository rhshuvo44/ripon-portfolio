import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { Prisma } from "@prisma/client";
import { AppError } from "@/errors";

export function handleError(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json(
      { error: error.message },
      { status: error.statusCode },
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: "Validation failed",
        details: (error.issues || []).map((e: any) => ({
          field: e.path.join("."),
          message: e.message,
        })),
      },
      { status: 400 },
    );
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return NextResponse.json(
        { error: "Duplicate field value" },
        { status: 409 },
      );
    }
    if (error.code === "P2023") {
      return NextResponse.json(
        { error: "Invalid ID format" },
        { status: 400 },
      );
    }
    if (error.code === "P2025") {
      return NextResponse.json(
        { error: "Resource not found" },
        { status: 404 },
      );
    }
  }

  if (error instanceof Prisma.PrismaClientValidationError) {
    return NextResponse.json(
      { error: "Invalid data provided" },
      { status: 400 },
    );
  }

  if (error instanceof Error) {
    console.error("Unhandled error:", error.message);
  }

  return NextResponse.json(
    { error: "Internal server error" },
    { status: 500 },
  );
}
