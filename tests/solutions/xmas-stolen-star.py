# Teacher solution: Christmas special, The Stolen Star
# answer who: Elf Pica
# answer time: 23:47
# answer real: no
# answer where: CLOCKTOWER
# answer canes: 100

# ---- run
with open("case_file.txt") as f:
    print(f.read())

# ---- run
import os
print(os.listdir("workshop"))

# ---- run
with open("workshop/sign_out.txt") as f:
    for line in f:
        if "star" in line.lower():
            print(line.strip())

# ---- run
with open("workshop/elf_rota.txt") as f:
    rota = f.read().splitlines()

with open("workshop/sign_out.txt") as f:
    for line in f:
        name = line[7:20].strip()
        if name not in rota:
            print(name)

# ---- run
secret = ""
with open("workshop/card.txt") as f:
    for line in f:
        secret = secret + line[0]
print(secret)

# ---- run
total = 0
with open("workshop/sign_out.txt") as f:
    for line in f:
        if "candy canes" in line:
            total = total + int(line.split("took: ")[1].split()[0])
print(total)
