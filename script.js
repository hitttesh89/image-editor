let filters = {
  brightness: {
    value: 100,
    min: 0,
    max: 200,
    unit: '%',
  },
  contrast: {
    value: 100,
    min: 0,
    max: 200,
    unit: '%',
  },
  saturation: {
    value: 100,
    min: 0,
    max: 200,
    unit: '%',
  },
  hueRotation: {
    value: 0,
    min: 0,
    max: 360,
    unit: 'deg',
  },
  grayscale: {
    value: 0,
    min: 0,
    max: 100,
    unit: '%',
  },
  sepia: {
    value: 0,
    min: 0,
    max: 100,
    unit: '%',
  },
  blur: {
    value: 0,
    min: 0,
    max: 20,
    unit: 'px',
  },
  opacity: {
    value: 100,
    min: 0,
    max: 100,
    unit: '%',
  },
  invert: {
    value: 0,
    min: 0,
    max: 100,
    unit: '%',
  },
}

const filtersContainer = document.querySelector('.filters');
const imageCanvas = document.querySelector('#image-canvas');
const imageInput = document.querySelector('#image-input');
const canvasContext = imageCanvas.getContext('2d');
const resetButton = document.querySelector('#reset-btn');
const downloadButton = document.querySelector('#download-btn');
const presetsContainer = document.querySelector('.presets');
let file = null;
let image = null;

function createFilterElement(name, unit='%' , value , min, max) {

   const div = document.createElement('div');
   div.classList.add('filter');

   const input = document.createElement('input');
   input.type = 'range';
   input.min = min;
   input.max = max;
   input.value = value;
   input.id = name;

   const p = document.createElement('p');
   p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener('input', (e) => {
      filters[name].value = input.value;
      applyFilters();
    });

    return div;




}

Object.keys(filters).forEach(key => {
  
  const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
  filtersContainer.appendChild(filterElement);
});

imageInput.addEventListener('change', (e) => {
   file = e.target.files[0];
  const imageplaceholder = document.querySelector('.placeholder');
  imageplaceholder.style.display = 'none';

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = function() {
    image = img;
    imageCanvas.width = img.width;
    imageCanvas.height = img.height;
    canvasContext.drawImage(img, 0, 0);
  }
})

function applyFilters() {

  canvasContext.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

  canvasContext.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
  `;

  canvasContext.drawImage(image, 0, 0);
}

resetButton.addEventListener('click', () => {

  filters = {
    brightness: {
      value: 100,
      min: 0,
      max: 200,
      unit: '%',
    },
    contrast: {
      value: 100,
      min: 0,
      max: 200,
      unit: '%',
    },
    saturation: {
      value: 100,
      min: 0,
      max: 200,
      unit: '%',
    },
    hueRotation: {
      value: 0,
      min: 0,
      max: 360,
      unit: 'deg',
    },
    grayscale: {
      value: 0,
      min: 0,
      max: 100,
      unit: '%',
    },
    sepia: {
      value: 0,
      min: 0,
      max: 100,
      unit: '%',
    },
    blur: {
      value: 0,
      min: 0,
      max: 20,
      unit: 'px',
    },
    opacity: {
      value: 100,
      min: 0,
      max: 100,
      unit: '%',
    },
    invert: {
      value: 0,
      min: 0,
      max: 100,
      unit: '%',
    },
  };

  /* Reset slider UI positions */
  Object.keys(filters).forEach((key) => {
    const input = document.getElementById(key);
    input.value = filters[key].value;
  });

  applyFilters();
});
downloadButton.addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'edited-image.png';
  link.href = imageCanvas.toDataURL();
  link.click();
});

const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotation: 0,
    grayscale: 0,
    sepia: 0,
    blur: 0,
    opacity: 100,
    invert: 0,
  },

  vintage: {
    brightness: 110,
    contrast: 120,
    saturation: 80,
    hueRotation: 0,
    grayscale: 10,
    sepia: 40,
    blur: 0,
    opacity: 100,
    invert: 0,
  },

  cool: {
    brightness: 105,
    contrast: 110,
    saturation: 120,
    hueRotation: 20,
    grayscale: 0,
    sepia: 0,
    blur: 0,
    opacity: 100,
    invert: 0,
  },

  warm: {
    brightness: 110,
    contrast: 105,
    saturation: 130,
    hueRotation: -15,
    grayscale: 0,
    sepia: 20,
    blur: 0,
    opacity: 100,
    invert: 0,
  },

  dramatic: {
    brightness: 90,
    contrast: 160,
    saturation: 70,
    hueRotation: 0,
    grayscale: 20,
    sepia: 10,
    blur: 0,
    opacity: 100,
    invert: 0,
  },

  cyberpunk: {
    brightness: 120,
    contrast: 150,
    saturation: 180,
    hueRotation: 40,
    grayscale: 0,
    sepia: 0,
    blur: 1,
    opacity: 100,
    invert: 0,
  },

  blackWhite: {
    brightness: 100,
    contrast: 130,
    saturation: 0,
    hueRotation: 0,
    grayscale: 100,
    sepia: 0,
    blur: 0,
    opacity: 100,
    invert: 0,
  },

  dreamy: {
    brightness: 120,
    contrast: 90,
    saturation: 120,
    hueRotation: 10,
    grayscale: 0,
    sepia: 15,
    blur: 2,
    opacity: 95,
    invert: 0,
  },
};

function applyPreset(presetName) {

  const preset = presets[presetName];

  Object.keys(preset).forEach((key) => {

    filters[key].value = preset[key];

    const slider = document.getElementById(key);

    if (slider) {
      slider.value = preset[key];
    }
  });

  applyFilters();
}
Object.keys(presets).forEach((presetName) => {

  const button = document.createElement('button');

  button.classList.add('preset-btn');

  button.innerText = presetName;

  button.addEventListener('click', () => {
    applyPreset(presetName);
  });

  presetsContainer.appendChild(button);
});