import com.android.tools.smali.dexlib2.DexFileFactory;
import com.android.tools.smali.dexlib2.Opcode;
import com.android.tools.smali.dexlib2.builder.MutableMethodImplementation;
import com.android.tools.smali.dexlib2.builder.instruction.*;
import com.android.tools.smali.dexlib2.iface.*;
import com.android.tools.smali.dexlib2.iface.instruction.*;
import com.android.tools.smali.dexlib2.iface.reference.MethodReference;
import com.android.tools.smali.dexlib2.immutable.ImmutableClassDef;
import com.android.tools.smali.dexlib2.immutable.ImmutableMethod;
import com.android.tools.smali.dexlib2.immutable.reference.ImmutableFieldReference;
import com.android.tools.smali.dexlib2.immutable.reference.ImmutableMethodReference;
import com.android.tools.smali.dexlib2.writer.io.FileDataStore;
import com.android.tools.smali.dexlib2.writer.pool.DexPool;
import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/** Build-time link against the pinned 603 notification builder. */
public final class LinkQuestionIsland {
    private static final String SERVICE = "Lcom/dsh/mobile/TaskKeepAliveService;";
    private static final String BUILDER = "Landroid/app/Notification$Builder;";
    private static final String MAP = "Ljava/util/Map;";

    private static Method decorate(Method method) {
        MutableMethodImplementation body = new MutableMethodImplementation(method.getImplementation());
        List<? extends Instruction> insns = body.getInstructions();
        int build = -1;
        boolean live = false;
        for (int i = 0; i < insns.size(); i++) {
            Instruction insn = insns.get(i);
            if (!(insn instanceof ReferenceInstruction)) continue;
            Object ref = ((ReferenceInstruction) insn).getReference();
            if (!(ref instanceof MethodReference)) continue;
            MethodReference call = (MethodReference) ref;
            if (SERVICE.equals(call.getDefiningClass()) && "liveUpdateUsable".equals(call.getName())) {
                Instruction result = insns.get(i + 1);
                live = result.getOpcode() == Opcode.MOVE_RESULT && ((OneRegisterInstruction) result).getRegisterA() == 7;
            }
            if (BUILDER.equals(call.getDefiningClass()) && "build".equals(call.getName())) {
                if (build >= 0 || ((FiveRegisterInstruction) insn).getRegisterC() != 12)
                    throw new IllegalStateException("Unexpected notification builder register");
                build = i;
            }
        }
        if (!live || build < 0 || body.getRegisterCount() != 19
                || !method.getParameterTypes().equals(Arrays.asList("I", "I")))
            throw new IllegalStateException("Unexpected task monitor layout");

        // Keep all branches to build() on the new first instruction. The three
        // scratch registers are dead here. v16 is this and v18 is pendingCount.
        var original = body.getInstructions().get(build);
        body.replaceInstruction(build, new BuilderInstruction22x(Opcode.MOVE_OBJECT_FROM16, 0, 16));
        body.addInstruction(++build, new BuilderInstruction22c(Opcode.IGET_OBJECT, 1, 0,
                new ImmutableFieldReference(SERVICE, "states", MAP)));
        body.addInstruction(++build, new BuilderInstruction22x(Opcode.MOVE_FROM16, 2, 18));
        body.addInstruction(++build, new BuilderInstruction35c(Opcode.INVOKE_STATIC, 5, 0, 1, 2, 7, 12,
                new ImmutableMethodReference("Lcom/dsh/mobile/QuestionIsland;", "decorate",
                        Arrays.asList(SERVICE, MAP, "I", "Z", BUILDER), "V")));
        body.addInstruction(++build, original);
        return new ImmutableMethod(SERVICE, method.getName(), method.getParameters(), method.getReturnType(),
                method.getAccessFlags(), method.getAnnotations(), method.getHiddenApiRestrictions(), body);
    }

    private static void write(DexPool pool, String path) throws IOException {
        FileDataStore file = new FileDataStore(new File(path));
        try { pool.writeTo(file); } finally { file.close(); }
    }

    public static void main(String[] args) throws IOException {
        DexFile input = DexFileFactory.loadDexFile(args[0], null);
        // The original primary DEX already references all 65536 method slots.
        // Rehome only the monitor in the existing Codeex component DEX.
        DexPool primary = new DexPool(input.getOpcodes());
        DexPool monitor = new DexPool(input.getOpcodes());
        int linked = 0;
        for (ClassDef cls : input.getClasses()) {
            if (!SERVICE.equals(cls.getType())) {
                primary.internClass(cls);
                continue;
            }
            List<Method> methods = new ArrayList<>();
            for (Method method : cls.getMethods()) {
                if ("buildForegroundNotification".equals(method.getName())) {
                    method = decorate(method);
                    linked++;
                }
                methods.add(method);
            }
            monitor.internClass(new ImmutableClassDef(SERVICE, cls.getAccessFlags(), cls.getSuperclass(),
                    cls.getInterfaces(), cls.getSourceFile(), cls.getAnnotations(), cls.getFields(), methods));
        }
        if (linked != 1) throw new IllegalStateException("Missing task monitor");
        write(primary, args[1]);
        write(monitor, args[2]);
    }
}
