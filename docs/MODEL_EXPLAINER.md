# 🧠 FarmSathi — Disease Detection Model: Plain-Language Explainer

> **Purpose:** This document helps your team explain the AI model to judges in simple terms.
> **Who should read this:** The team member who runs the Colab notebook.

---

## 1. What does the model do?

**In one sentence:**
> The model looks at a photo of a plant leaf and tells us whether the plant is healthy or has a disease, along with how confident it is.

**Analogy for judges:**
> Think of it like a doctor looking at a patient. The doctor examines the symptoms (spots, color changes) and makes a diagnosis. Our model does the same — it examines the leaf image and makes a diagnosis.

---

## 2. How does it work? (Simple version)

```
Leaf Photo (224x224 pixels)
        ↓
MobileNetV2 (pre-trained neural network)
        ↓
Learns patterns: spots, color, texture
        ↓
Predicts: "Early Blight" with 87% confidence
```

**Key terms to know:**
- **Neural Network:** A computer program that learns patterns from examples, like how a child learns to recognize animals by seeing many pictures.
- **MobileNetV2:** A pre-trained model that already knows how to recognize basic image features (edges, shapes, colors). We "fine-tuned" it for plant diseases.
- **Transfer Learning:** Instead of training from scratch (which needs millions of images), we started with a model that already understands images and taught it specifically about plant diseases.
- **Confidence Score:** How sure the model is. 87% means it's fairly confident but not 100% certain.

---

## 3. What data did we use?

- **Dataset:** PlantVillage (public, free, academic dataset)
- **Crops covered:** Tomato, Potato, Corn (Maize), Wheat
- **Classes:** Healthy + various diseases (Early Blight, Late Blight, Common Rust, Leaf Rust, etc.)
- **Why this dataset:** It's the standard public dataset used in agricultural AI research

---

## 4. How was it trained?

1. **Downloaded** the PlantVillage dataset (free)
2. **Selected** only Tomato, Potato, Corn, Wheat classes
3. **Split** into 80% training / 20% validation
4. **Used transfer learning:** Took MobileNetV2 (pre-trained on ImageNet) and added our own classification layer
5. **Trained** for 10 epochs on Google Colab's free T4 GPU (~20-30 minutes)
6. **Evaluated** on the validation set to measure accuracy

---

## 5. What do the numbers mean?

- **Validation Accuracy:** The percentage of validation images the model correctly classified. (This will be shown in the notebook output — use the real number, don't invent one.)
- **Loss:** How "wrong" the model is. Lower is better.
- **Confidence:** For each prediction, the model outputs a probability for each class. The highest one is the prediction.

---

## 6. Limitations (be honest with judges)

- The model was trained on **lab-style leaf images** — real-world photos may be less accurate
- It works best for the **crops it was trained on** (Tomato, Potato, Corn, Wheat)
- It can't detect **all** diseases — only the ones in the training data
- The confidence score helps users know when to trust the result

---

## 7. How to answer common judge questions

**Q: "Did you train this model yourself?"**
> "Yes. We used transfer learning with MobileNetV2. We downloaded the free PlantVillage dataset, fine-tuned the model in Google Colab, and evaluated it on a validation set. The training code is in our GitHub repository."

**Q: "What is transfer learning?"**
> "Instead of training a neural network from scratch, we started with MobileNetV2 which was already trained on millions of general images. We then fine-tuned it on plant disease images. This is faster and needs less data."

**Q: "What is the model's accuracy?"**
> "Our validation accuracy was [X]%. We don't claim higher accuracy than what we actually measured."

**Q: "Why did you use MobileNetV2?"**
> "It's lightweight and efficient — it runs fast even on modest hardware, which is important for farmers who may not have powerful devices."

**Q: "What happens if the model is wrong?"**
> "We show the confidence score so users know the certainty level. We also provide treatment guidance, but we always recommend consulting a local agricultural expert for confirmation."

---

## 8. Quick cheat sheet

| Term | Simple meaning |
|------|---------------|
| Neural Network | A program that learns patterns from examples |
| MobileNetV2 | A pre-trained image recognition model |
| Transfer Learning | Starting from a pre-trained model instead of scratch |
| Epoch | One full pass through the training data |
| Validation Set | Images the model never saw during training, used to test it |
| Confidence | How sure the model is about its prediction |
| PlantVillage | Free public dataset of plant disease images |

---

*FarmSathi — NexBuildOn Hack 2026 | Problem Statement 7: Smart Agriculture*