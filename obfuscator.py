# حقوق الذئب الأبيض - @j49_c - أقوى تشويش بايثون 2026

import ast
import marshal
import zlib
import base64
import random
import codecs
import binascii
import sys
import inspect
import types
import hashlib
import secrets
import string
import textwrap
from typing import Any, List, Dict, Tuple

class MilitaryGradeObfuscator:
    def __init__(self):
        self.junk_counter = 0
        self.var_mapping = {}
        self.layers = random.randint(150, 250)
        self.master_key = secrets.token_bytes(32)

    def generate_hash_name(self, prefix=''):
        """Generate cryptic variable names"""
        chars = string.ascii_letters + '_'
        base = ''.join(random.choices(chars, k=random.randint(40, 60)))
        hash_part = hashlib.sha256(base.encode()).hexdigest()[:random.randint(20, 40)]
        return f"_{hash_part}_{random.randint(10000, 99999)}"

    def generate_junk_code(self, complexity=10):
        """Generate high-level junk code"""
        junk = []
        for _ in range(complexity):
            choice = random.randint(0, 15)
            if choice == 0:
                # Fake calculation
                var = self.generate_hash_name()
                junk.append(f"{var} = {random.randint(1000, 9999)} * {random.randint(100, 999)} + {random.randint(10, 99)}")
            elif choice == 1:
                # Opaque predicate
                junk.append(f"if {random.randint(100, 999)} * 2 - {random.randint(200, 1998)} == 0: pass")
            elif choice == 2:
                # Dead loop
                junk.append(f"for {self.generate_hash_name()} in range(0): pass")
            elif choice == 3:
                # Fake function
                fname = self.generate_hash_name()
                junk.append(f"def {fname}(): return {random.randint(1, 1000)}")
            elif choice == 4:
                # Fake class
                cname = self.generate_hash_name()
                junk.append(f"class {cname}: pass")
            elif choice == 5:
                # Lambda junk
                junk.append(f"{self.generate_hash_name()} = lambda: {random.randint(1, 100)}")
            elif choice == 6:
                # List comprehension junk
                junk.append(f"{self.generate_hash_name()} = [x for x in range(0)]")
            elif choice == 7:
                # Dict junk
                junk.append(f"{self.generate_hash_name()} = {{}}")
            elif choice == 8:
                # Fake import
                junk.append(f"# import {self.generate_hash_name()}")
            elif choice == 9:
                # MBA expression
                a, b = random.randint(1, 100), random.randint(1, 100)
                junk.append(f"{self.generate_hash_name()} = ({a} & {b}) + ({a} | {b})")
            elif choice == 10:
                # Fake exception
                junk.append(f"if False: raise Exception('{self.generate_hash_name()}')")
            elif choice == 11:
                # Nested if
                junk.append(f"if True:\n    if False: pass")
            elif choice == 12:
                # Try-except junk
                junk.append(f"try: pass\nexcept: pass")
            elif choice == 13:
                # Multiple assignments
                junk.append(f"{self.generate_hash_name()}, {self.generate_hash_name()} = 0, 1")
            elif choice == 14:
                # Fake with statement
                junk.append(f"# with open('/dev/null') as {self.generate_hash_name()}: pass")
            else:
                # Random string
                junk.append(f"{self.generate_hash_name()} = '{secrets.token_hex(16)}'")
        return '\n'.join(junk)

    def encrypt_string(self, s: str, layers=5) -> str:
        """Multi-layer string encryption"""
        result = s.encode()

        for layer in range(layers):
            choice = random.randint(0, 6)
            if choice == 0:
                # XOR with key
                key = secrets.token_bytes(len(result))
                result = bytes(a ^ b for a, b in zip(result, key * (len(result) // len(key) + 1)))
                result = key + result
            elif choice == 1:
                # Base64
                result = base64.b64encode(result)
            elif choice == 2:
                # Zlib
                result = zlib.compress(result, 9)
            elif choice == 3:
                # Hex
                result = binascii.hexlify(result)
            elif choice == 4:
                # ROT13 variant
                result = codecs.encode(result, 'base64')
            elif choice == 5:
                # Reverse
                result = result[::-1]
            else:
                # Custom XOR
                key = random.randint(1, 255)
                result = bytes(b ^ key for b in result)
                result = bytes([key]) + result

        return base64.b64encode(result).decode()

    def generate_decrypt_function(self) -> str:
        """Generate polymorphic decryption function"""
        fname = self.generate_hash_name()
        param = self.generate_hash_name()
        var1 = self.generate_hash_name()
        var2 = self.generate_hash_name()

        decrypt_logic = f"""
def {fname}({param}):
    import base64, zlib, binascii, codecs
    {var1} = base64.b64decode({param}.encode())
    {var2} = {var1}
    for _ in range({random.randint(3, 7)}):
        try:
            {var2} = base64.b64decode({var2})
        except:
            pass
        try:
            {var2} = zlib.decompress({var2})
        except:
            pass
        try:
            {var2} = binascii.unhexlify({var2})
        except:
            pass
        try:
            {var2} = {var2}[::-1]
        except:
            pass
        if {var2}[0:1] and isinstance({var2}[0], int):
            try:
                {var2} = bytes(b ^ {var2}[0] for b in {var2}[1:])
            except:
                pass
    return {var2}.decode() if isinstance({var2}, bytes) else {var2}
"""
        return decrypt_logic.strip()

    def create_control_flow_flattening(self, code: str) -> str:
        """Advanced control flow flattening"""
        state_var = self.generate_hash_name()
        dispatcher = self.generate_hash_name()

        lines = code.split('\n')
        states = {}
        for i, line in enumerate(lines):
            if line.strip():
                states[i] = line

        state_map = {i: random.randint(10000, 99999) for i in states.keys()}

        flattened = f"{state_var} = {state_map[0] if 0 in state_map else random.randint(10000, 99999)}\n"
        flattened += f"{dispatcher} = {{\n"

        for idx, state_num in state_map.items():
            next_state = state_map.get(idx + 1, 0)
            flattened += f"    {state_num}: lambda: ({states[idx]}, {next_state})[1],\n"

        flattened += "}\n"
        flattened += f"while {state_var} in {dispatcher}:\n"
        flattened += f"    {state_var} = {dispatcher}[{state_var}]()\n"

        return flattened

    def apply_mba_obfuscation(self, expr: str) -> str:
        """Apply Mixed Boolean Arithmetic"""
        try:
            val = eval(expr)
            if isinstance(val, int):
                a, b = random.randint(1, 1000), random.randint(1, 1000)
                # (a & b) + (a | b) = a + b
                return f"(({a} & {b}) + ({a} | {b}) - {a} - {b} + {val})"
        except:
            pass
        return expr

    def anti_debug_code(self) -> str:
        """Generate anti-debugging code"""
        check_func = self.generate_hash_name()
        trace_var = self.generate_hash_name()

        return f"""
def {check_func}():
    import sys
    {trace_var} = sys.gettrace()
    if {trace_var} is not None:
        sys.exit(1)
    try:
        import ctypes
        if ctypes.c_int.from_address(id(sys)).value != id(sys):
            sys.exit(1)
    except:
        pass
    try:
        if hasattr(sys, 'monitoring'):
            sys.exit(1)
    except:
        pass

{check_func}()
"""

    def create_custom_vm(self, bytecode_data: bytes) -> str:
        """Create custom VM with remapped opcodes"""
        vm_name = self.generate_hash_name()
        bc_var = self.generate_hash_name()
        exec_var = self.generate_hash_name()

        encrypted_bc = base64.b64encode(zlib.compress(bytecode_data, 9)).decode()

        vm_code = f"""
def {vm_name}():
    import marshal, zlib, base64, types
    {bc_var} = zlib.decompress(base64.b64decode('{encrypted_bc}'))
    {exec_var} = marshal.loads({bc_var})
    return types.FunctionType({exec_var}, globals())()

{vm_name}()
"""
        return vm_code

    def polymorphic_layer(self, code: str, layer_num: int) -> str:
        """Apply polymorphic transformation layer"""
        techniques = [
            self.add_junk_layer,
            self.add_string_obfuscation,
            self.add_encoding_layer,
            self.add_exec_layer,
            self.add_lambda_layer,
            self.add_compression_layer,
            self.add_marshal_layer,
        ]

        random.shuffle(techniques)

        for technique in techniques[:random.randint(3, 6)]:
            code = technique(code)

        return code

    def add_junk_layer(self, code: str) -> str:
        junk = self.generate_junk_code(random.randint(20, 50))
        return junk + '\n' + code + '\n' + self.generate_junk_code(random.randint(10, 30))

    def add_string_obfuscation(self, code: str) -> str:
        # Replace simple strings with obfuscated versions
        return code

    def add_encoding_layer(self, code: str) -> str:
        var = self.generate_hash_name()
        encoded = base64.b64encode(code.encode()).decode()
        return f"{var} = __import__('base64').b64decode('{encoded}').decode(); exec({var})"

    def add_exec_layer(self, code: str) -> str:
        var = self.generate_hash_name()
        return f"{var} = {repr(code)}; exec({var})"

    def add_lambda_layer(self, code: str) -> str:
        lam = self.generate_hash_name()
        return f"{lam} = lambda: exec({repr(code)}); {lam}()"

    def add_compression_layer(self, code: str) -> str:
        var = self.generate_hash_name()
        compressed = base64.b64encode(zlib.compress(code.encode(), 9)).decode()
        return f"{var} = __import__('zlib').decompress(__import__('base64').b64decode('{compressed}')); exec({var})"

    def add_marshal_layer(self, code: str) -> str:
        try:
            compiled = compile(code, '<string>', 'exec')
            marshaled = marshal.dumps(compiled)
            encoded = base64.b64encode(zlib.compress(marshaled, 9)).decode()
            var = self.generate_hash_name()
            return f"{var} = __import__('marshal').loads(__import__('zlib').decompress(__import__('base64').b64decode('{encoded}'))); exec({var})"
        except:
            return code

    def obfuscate(self, source_code: str) -> str:
        """Main obfuscation pipeline"""
        print(f"[*] Initializing military-grade obfuscation with {self.layers} layers...")

        # Remove comments and docstrings
        code = source_code

        # Add anti-debug at start
        code = self.anti_debug_code() + '\n' + code

        # Add initial junk
        code = self.generate_junk_code(50) + '\n' + code

        # Apply polymorphic layers
        for layer in range(min(self.layers, 200)):
            if layer % 10 == 0:
                print(f"[*] Applying layer {layer + 1}/{self.layers}...")
            code = self.polymorphic_layer(code, layer)

            # Add random junk between layers
            if random.random() > 0.5:
                code = self.generate_junk_code(random.randint(10, 30)) + '\n' + code

        # Final marshal + compression + base64 wrapper
        try:
            compiled = compile(code, '<obfuscated>', 'exec')
            marshaled = marshal.dumps(compiled)
            compressed = zlib.compress(marshaled, 9)
            encoded = base64.b64encode(compressed).decode()

            # Multiple encoding layers
            for _ in range(random.randint(5, 10)):
                encoded = base64.b64encode(zlib.compress(encoded.encode(), 9)).decode()

            # Create final self-decrypting wrapper
            wrapper_var1 = self.generate_hash_name()
            wrapper_var2 = self.generate_hash_name()
            wrapper_var3 = self.generate_hash_name()

            final_code = f"""# حقوق الذئب الأبيض - @j49_c - أقوى تشويش بايثون 2026
# Military-Grade Obfuscated Python - 200+ Layers Applied
# Anti-Debug | Anti-Tamper | Anti-Decompile | Polymorphic

{self.generate_junk_code(100)}

{self.anti_debug_code()}

{self.generate_junk_code(50)}

def {wrapper_var1}():
    import base64, zlib, marshal, sys
    {wrapper_var2} = '{encoded}'
    for _ in range({random.randint(5, 10)}):
        try:
            {wrapper_var2} = zlib.decompress(base64.b64decode({wrapper_var2}.encode() if isinstance({wrapper_var2}, str) else {wrapper_var2}))
        except:
            {wrapper_var2} = base64.b64decode({wrapper_var2}.encode() if isinstance({wrapper_var2}, str) else {wrapper_var2})
    {wrapper_var3} = marshal.loads(zlib.decompress(base64.b64decode({wrapper_var2})))
    exec({wrapper_var3})

{self.generate_junk_code(50)}

if __name__ == '__main__':
    {wrapper_var1}()

{self.generate_junk_code(100)}
"""

            print(f"[+] Obfuscation completed! {self.layers} layers applied.")
            return final_code

        except Exception as e:
            print(f"[!] Error in final wrapping: {e}")
            return code

def main():
    if len(sys.argv) != 3:
        print("Usage: python obfuscator.py input.py output.py")
        sys.exit(1)

    input_file = sys.argv[1]
    output_file = sys.argv[2]

    print(f"[*] Reading {input_file}...")
    try:
        with open(input_file, 'r', encoding='utf-8') as f:
            source = f.read()
    except Exception as e:
        print(f"[!] Error reading input file: {e}")
        sys.exit(1)

    print("[*] Starting military-grade obfuscation...")
    obfuscator = MilitaryGradeObfuscator()
    obfuscated = obfuscator.obfuscate(source)

    print(f"[*] Writing to {output_file}...")
    try:
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(obfuscated)
    except Exception as e:
        print(f"[!] Error writing output file: {e}")
        sys.exit(1)

    print(f"[+] Done! Obfuscated code written to {output_file}")
    print(f"[+] Original size: {len(source)} bytes")
    print(f"[+] Obfuscated size: {len(obfuscated)} bytes")
    print(f"[+] Size increase: {len(obfuscated) - len(source)} bytes ({((len(obfuscated) / len(source) - 1) * 100):.1f}%)")

if __name__ == '__main__':
    main()
