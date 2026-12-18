# FoodVision AI – A Restaurant Food Image Generator

FGCT6020 Artificial Intelligence and Creativity – University for the Creative Arts (2026/27)
Student: Shiva Lamsal (2413800)

This project fine-tunes Stable Diffusion 1.5 with LoRA on chicken curry photos from Food-101 to generate food images for restaurant advertising, using Raj Durbar Indian and Nepalese Restaurant as a case study. Images from the custom LoRA, the base model, ChatGPT and real photos were compared using CLIP, LPIPS and a blind human survey.

## Notebooks (run in order in Google Colab)

| File | Purpose |
|---|---|
| 01_base_model_test.ipynb | Test the base Stable Diffusion 1.5 model |
| 02_dataset_preparation.ipynb | Download Food-101 and extract the chicken curry images |
| 03_image_selection.ipynb | CLIP ranking and human review (68 images kept) |
| 04_preprocessing.ipynb | Centre-crop to 512 × 512 and write captions |
| 05_lora_training.ipynb | Train the LoRA and generate evaluation images |
| 06_evaluation.ipynb | Prepare the blind rating set (32 images) |
| 07_build_rating_form.gs | Google Apps Script that builds the blind survey form |
| 08_metrics.ipynb | CLIP score and LPIPS for the 32 rating images |
| 09_image_generator_app.ipynb | Gradio image generator app and advert creation |
| 10_analysis.ipynb | Survey analysis, Spearman correlations and charts |

## Requirements

Google Colab with a GPU (T4). Main libraries: torch, diffusers, transformers, accelerate, peft, gradio, lpips, pandas, scipy, matplotlib. Each notebook installs what it needs with `pip install` in its first cells.

## How to run

1. Open a notebook in Google Colab and select Runtime → Change runtime type → T4 GPU.
2. Mount Google Drive when asked; the notebooks read and save files in the project folder on Drive.
3. Run the notebooks in number order (01 to 10).

## Results (15 raters, 480 ratings)

- ChatGPT images were rated almost as realistic as real photos (4.13 vs 4.19 out of 5) and more suitable for adverts (4.11 vs 3.74).
- The custom LoRA was rated lower than the base model (realism 3.15 vs 3.39), possibly because it learnt the amateur style of the Food-101 photos.
- CLIP and LPIPS did not agree with human ratings (weak, non-significant Spearman correlations).

## Main settings

- Training: LoRA rank 8, 500 steps, learning rate 1e-4 (cosine), batch size 1 with 4 gradient accumulation steps, fp16, seed 42, Colab T4 GPU (about 18 minutes)
- Generation: 30 steps, guidance scale 7.5, LoRA strength 0.5

## Data

The Food-101 images and generated images are not included in this repository. Food-101 images are not owned by ETH Zurich, and its licence limits use beyond scientific fair use. Raj Durbar photos were used with the manager's permission for this project only.

## AI use

Claude (Anthropic) helped explain, write and debug code, and drafted this README. I ran all notebooks and checked all outputs myself. Full details are in the AI declaration and Appendix I of the documentation.
