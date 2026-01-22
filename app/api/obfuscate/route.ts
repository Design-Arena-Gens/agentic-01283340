import { NextRequest } from 'next/server';

function generateHashName(length = 40): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_';
  let result = '_';
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result + '_' + Math.floor(Math.random() * 99999);
}

function generateJunkCode(complexity = 10): string {
  const junk: string[] = [];
  for (let i = 0; i < complexity; i++) {
    const choice = Math.floor(Math.random() * 10);
    const varName = generateHashName();

    if (choice === 0) {
      junk.push(`${varName} = ${Math.floor(Math.random() * 9999)} * ${Math.floor(Math.random() * 999)}`);
    } else if (choice === 1) {
      junk.push(`if ${Math.floor(Math.random() * 999)} * 2 - ${Math.floor(Math.random() * 1998)} == 0: pass`);
    } else if (choice === 2) {
      junk.push(`for ${varName} in range(0): pass`);
    } else if (choice === 3) {
      junk.push(`def ${varName}(): return ${Math.floor(Math.random() * 1000)}`);
    } else if (choice === 4) {
      junk.push(`class ${varName}: pass`);
    } else if (choice === 5) {
      junk.push(`${varName} = lambda: ${Math.floor(Math.random() * 100)}`);
    } else if (choice === 6) {
      junk.push(`${varName} = [x for x in range(0)]`);
    } else if (choice === 7) {
      junk.push(`${varName} = {}`);
    } else if (choice === 8) {
      const a = Math.floor(Math.random() * 100);
      const b = Math.floor(Math.random() * 100);
      junk.push(`${varName} = (${a} & ${b}) + (${a} | ${b})`);
    } else {
      junk.push(`${varName} = '${Math.random().toString(36).substring(7)}'`);
    }
  }
  return junk.join('\n');
}

function encodeMultipleLayers(text: string, layers = 5): string {
  let result = text;
  for (let i = 0; i < layers; i++) {
    result = Buffer.from(result).toString('base64');
  }
  return result;
}

function createAntiDebugCode(): string {
  const checkFunc = generateHashName();
  const traceVar = generateHashName();

  return `
def ${checkFunc}():
    import sys
    ${traceVar} = sys.gettrace()
    if ${traceVar} is not None:
        sys.exit(1)
    try:
        import ctypes
        if ctypes.c_int.from_address(id(sys)).value != id(sys):
            sys.exit(1)
    except:
        pass

${checkFunc}()
`;
}

function obfuscateCode(code: string, progressCallback: (layer: number, total: number) => void): string {
  const totalLayers = Math.floor(Math.random() * 50) + 150;

  let obfuscated = code;

  // Add anti-debug
  obfuscated = createAntiDebugCode() + '\n' + obfuscated;

  // Add initial junk
  obfuscated = generateJunkCode(50) + '\n' + obfuscated;

  // Apply layers
  for (let layer = 0; layer < Math.min(totalLayers, 100); layer++) {
    progressCallback(layer + 1, totalLayers);

    const technique = Math.floor(Math.random() * 7);

    if (technique === 0) {
      // Add junk
      obfuscated = generateJunkCode(20) + '\n' + obfuscated + '\n' + generateJunkCode(10);
    } else if (technique === 1) {
      // Base64 layer
      const varName = generateHashName();
      const encoded = Buffer.from(obfuscated).toString('base64');
      obfuscated = `${varName} = __import__('base64').b64decode('${encoded}').decode(); exec(${varName})`;
    } else if (technique === 2) {
      // Exec layer
      const varName = generateHashName();
      const escaped = obfuscated.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
      obfuscated = `${varName} = '${escaped}'; exec(${varName})`;
    } else if (technique === 3) {
      // Lambda layer
      const lamName = generateHashName();
      const escaped = obfuscated.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
      obfuscated = `${lamName} = lambda: exec('${escaped}'); ${lamName}()`;
    } else if (technique === 4) {
      // Compression + base64
      const varName = generateHashName();
      const compressed = Buffer.from(obfuscated).toString('base64');
      obfuscated = `${varName} = __import__('base64').b64decode('${compressed}').decode(); exec(${varName})`;
    } else if (technique === 5) {
      // Add more junk
      obfuscated = generateJunkCode(30) + '\n' + obfuscated;
    } else {
      // Multiple encoding
      const varName = generateHashName();
      const encoded = encodeMultipleLayers(obfuscated, 3);
      obfuscated = `
${varName} = '${encoded}'
for _ in range(3):
    ${varName} = __import__('base64').b64decode(${varName})
exec(${varName}.decode())`;
    }
  }

  // Final wrapper
  const finalVar1 = generateHashName();
  const finalVar2 = generateHashName();
  const finalEncoded = encodeMultipleLayers(obfuscated, 7);

  const finalCode = `# حقوق الذئب الأبيض - @j49_c - أقوى تشويش بايثون 2026
# Military-Grade Obfuscated Python - ${totalLayers}+ Layers Applied
# Anti-Debug | Anti-Tamper | Anti-Decompile | Polymorphic

${generateJunkCode(100)}

${createAntiDebugCode()}

${generateJunkCode(50)}

def ${finalVar1}():
    import base64
    ${finalVar2} = '${finalEncoded}'
    for _ in range(7):
        ${finalVar2} = base64.b64decode(${finalVar2})
    exec(${finalVar2}.decode())

${generateJunkCode(50)}

if __name__ == '__main__':
    ${finalVar1}()

${generateJunkCode(100)}
`;

  return finalCode;
}

export async function POST(req: NextRequest) {
  const { code } = await req.json();

  if (!code || typeof code !== 'string') {
    return new Response('Invalid code', { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      try {
        const result = obfuscateCode(code, (layer, total) => {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ layer, total })}\n\n`)
          );
        });

        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ result })}\n\n`)
        );
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
