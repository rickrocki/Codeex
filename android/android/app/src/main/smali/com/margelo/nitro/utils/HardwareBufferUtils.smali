.class public final Lcom/margelo/nitro/utils/HardwareBufferUtils;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final Companion:Lc31;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lc31;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/utils/HardwareBufferUtils;->Companion:Lc31;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$copyHardwareBuffer(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/margelo/nitro/utils/HardwareBufferUtils;->copyHardwareBuffer(Ljava/lang/Object;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$copyHardwareBuffer(Ljava/lang/Object;Ljava/lang/Object;)V
    .locals 0

    .line 6
    invoke-static {p0, p1}, Lcom/margelo/nitro/utils/HardwareBufferUtils;->copyHardwareBuffer(Ljava/lang/Object;Ljava/lang/Object;)V

    return-void
.end method

.method private static final native copyHardwareBuffer(Ljava/lang/Object;)Ljava/lang/Object;
.end method

.method private static final native copyHardwareBuffer(Ljava/lang/Object;Ljava/lang/Object;)V
.end method
