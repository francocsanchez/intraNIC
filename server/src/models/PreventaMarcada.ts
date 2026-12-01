import { Document, Schema, Types, model } from "mongoose";

export interface IPreventaMarcada extends Document {
  numeroOperacion: number;
  marcada: boolean;
  marcadaPor: Types.ObjectId;
  marcadaPorNombre: string;
  marcadaEn: Date;
  desmarcadaPor?: Types.ObjectId | null;
  desmarcadaPorNombre?: string | null;
  desmarcadaEn?: Date | null;
}

const preventaMarcadaSchema = new Schema<IPreventaMarcada>(
  {
    numeroOperacion: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    marcada: {
      type: Boolean,
      default: true,
      required: true,
    },
    marcadaPor: {
      type: Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
    marcadaPorNombre: {
      type: String,
      required: true,
      trim: true,
    },
    marcadaEn: {
      type: Date,
      required: true,
    },
    desmarcadaPor: {
      type: Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },
    desmarcadaPorNombre: {
      type: String,
      default: null,
      trim: true,
    },
    desmarcadaEn: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export default model<IPreventaMarcada>("preventa_marcada", preventaMarcadaSchema);
