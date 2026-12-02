import { Document, Schema, Types, model } from "mongoose";

export interface IOperacionBonoTasa extends Document {
  numeroOperacion: number;
  bonoPatentamiento: boolean;
  bonoUsado: boolean;
  bonoFinanciacion: boolean;
  bonoPremium: boolean;
  observaciones: string;
  updatedBy: Types.ObjectId;
  updatedByName: string;
  createdAt: Date;
  updatedAt: Date;
}

const operacionBonoTasaSchema = new Schema<IOperacionBonoTasa>(
  {
    numeroOperacion: { type: Number, required: true, unique: true, index: true },
    bonoPatentamiento: { type: Boolean, default: false, required: true },
    bonoUsado: { type: Boolean, default: false, required: true },
    bonoFinanciacion: { type: Boolean, default: false, required: true },
    bonoPremium: { type: Boolean, default: false, required: true },
    observaciones: { type: String, default: "", trim: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
    updatedByName: { type: String, required: true, trim: true },
  },
  { timestamps: true, collection: "operaciones_bonos_tasa" },
);

export default model<IOperacionBonoTasa>("operaciones_bonos_tasa", operacionBonoTasaSchema);
