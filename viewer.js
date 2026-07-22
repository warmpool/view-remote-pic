let allImages = [];
let filteredImages = [];
let index = 0;

const viewer = document.getElementById('viewer');
const list = document.getElementById('list');
const dirSelect = document.getElementById('dirSelect');

function normalize(p) {
    return p.replace(/^\.?\//, '');
}

// Get ALL directory levels for a path
function allDirsForPath(path) {
    const parts = normalize(path).split('/');
    const dirs = ['.'];
    for (let i = 1; i < parts.length; i++) {
        dirs.push(parts.slice(0, i).join('/'));
    }
    return dirs;
}

async function loadFiles() {
    const res = await fetch('/files.json');
    const dir = dirSelect.value;
    allImages = (await res.json()).map(normalize);

    buildDropdown();
    applyFilter(dir);
    dirSelect.value = dir
}

function buildDropdown() {
    const dirs = new Set(['.']);

    allImages.forEach(p => {
        allDirsForPath(p).forEach(d => dirs.add(d));
    });

    const sorted = [...dirs].sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true })
    );

    dirSelect.innerHTML = '';
    sorted.forEach(d => {
        const label = d === '.'
            ? '.'
            : '  '.repeat(d.split('/').length - 1) + d;
        dirSelect.add(new Option(label, d));
    });

    dirSelect.onchange = () => applyFilter(dirSelect.value);
}

function applyFilter(dir) {
    filteredImages = allImages.filter(p =>
        dir === '.' ? true : p.startsWith(dir + '/')
    );

    index = 0;
    rebuildList();
    show();
}

function rebuildList() {
    list.innerHTML = '';
    filteredImages.forEach((img, i) => {
        const div = document.createElement('div');
        div.textContent = img.replace(dirSelect.value + '/', '');
        div.onclick = () => {
            index = i;
            show();
        };
        list.appendChild(div);
    });
}

function show() {
    if (!filteredImages.length) {
        viewer.src = '';
        return;
    }
    viewer.src = filteredImages[index];
    highlight();
}

function highlight() {
    [...list.children].forEach((el, i) =>
        el.classList.toggle('active', i === index)
    );
}

document.addEventListener('keydown', e => {
    if (!filteredImages.length) return;

    if (e.key === 'ArrowRight') {
        index = (index + 1) % filteredImages.length;
        show();
    } else if (e.key === 'ArrowLeft') {
        index = (index - 1 + filteredImages.length) % filteredImages.length;
        show();
    }
});
//
// Button click: call /refresh endpoint then reload file list
document.getElementById('refreshBtn').addEventListener('click', async () => {
    try {
        await fetch('/refresh'); // trigger server function
        loadFiles();       // reload updated list
        console.log("File list refreshed!");
    } catch (err) {
        console.error(err);
    }
});

loadFiles();

