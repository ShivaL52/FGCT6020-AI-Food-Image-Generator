function buildRatingForm() {
  var folderId = "1LIlf53LtTxZ4y7v6F0lO2SZUzsWZhnXg";
  var folder = DriveApp.getFolderById(folderId);

  // collect img_01.jpg ... img_32.jpg and sort them by name
  var files = [];
  var iterator = folder.getFiles();
  while (iterator.hasNext()) {
    var file = iterator.next();
    if (file.getName().indexOf("img_") === 0) {
      files.push(file);
    }
  }
  files.sort(function (a, b) {
    return a.getName().localeCompare(b.getName());
  });

  var form = FormApp.create("Restaurant Food Image Evaluation");
  form.setDescription(
    "This anonymous survey is part of my university project (FGCT6020, AI and Creativity). " +
    "You will see 32 food images. Some are real photographs and some are AI-generated. " +
    "Please rate each image honestly. The survey takes about 10-15 minutes. " +
    "No names or personal data are collected, and your answers are used only for this project. " +
    "Taking part is voluntary, and you can stop at any time. By continuing, you agree to take part."
  );
  form.setCollectEmail(false);
  form.setProgressBar(true);

  for (var i = 0; i < files.length; i++) {
    var number = i + 1;
    var title = "Image " + number;

    form.addPageBreakItem().setTitle(title);
    form.addImageItem().setTitle(title).setImage(files[i].getBlob());

    form.addScaleItem()
      .setTitle("How realistic is this image?")
      .setBounds(1, 5).setLabels("Not realistic", "Very realistic")
      .setRequired(true);

    form.addScaleItem()
      .setTitle("How visually appealing is this image?")
      .setBounds(1, 5).setLabels("Not appealing", "Very appealing")
      .setRequired(true);

    form.addScaleItem()
      .setTitle("How suitable is this image for a restaurant's social media advert?")
      .setBounds(1, 5).setLabels("Not suitable", "Very suitable")
      .setRequired(true);

    form.addMultipleChoiceItem()
      .setTitle("Is this a real photo or AI-generated?")
      .setChoiceValues(["Real photo", "AI-generated", "Not sure"])
      .setRequired(true);
  }

  Logger.log("Images added: " + files.length);
  Logger.log("Edit the form here: " + form.getEditUrl());
}
