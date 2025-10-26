import mongoose from "mongoose";

const brandsSchema = new mongoose.Schema(
  {
    brand: {
      type: String,
      require: true,
      trim: true,
      validate: {
        validator: function(v) {
          try {
            new URL(v);
            return true;
          } catch (err) {
            return false;
          }
        },
        message: props => `${props.value} is not valid image URL`
      }
    },
    buttonLink: {
      type: String,
        require: true,
      trim: true,
        validate: {
            validator: function(v) {
                try {
                    new URL(v);
                    return true;
                }catch(err) {
                    return false;
                }
            },
            message: props => `${props.value} is not a valid URL`
      }
    }
  },
  { timestamps: true }
);

const Brands = mongoose.model("Brands", brandsSchema);
export default Brands;
