.class public final Lcom/facebook/react/bridge/ArrayBuffer;
.super Lcom/facebook/jni/HybridClassBase;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/bridge/ArrayBuffer$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;


# instance fields
.field private final buffer:Ljava/nio/ByteBuffer;

.field private final isOwningBytes:Z


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 8
    .line 9
    invoke-static {}, Lcom/facebook/react/bridge/ReactNativeJniCommonSoLoader;->staticInit()V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public constructor <init>(I)V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 2
    .line 3
    invoke-static {v0, p1}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->access$allocateDirect(Lcom/facebook/react/bridge/ArrayBuffer$Companion;I)Ljava/nio/ByteBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    const/4 v0, 0x1

    .line 8
    invoke-direct {p0, p1, v0}, Lcom/facebook/react/bridge/ArrayBuffer;-><init>(Ljava/nio/ByteBuffer;Z)V

    .line 9
    .line 10
    .line 11
    iget-object p1, p0, Lcom/facebook/react/bridge/ArrayBuffer;->buffer:Ljava/nio/ByteBuffer;

    .line 12
    .line 13
    iget-boolean v0, p0, Lcom/facebook/react/bridge/ArrayBuffer;->isOwningBytes:Z

    .line 14
    .line 15
    invoke-direct {p0, p1, v0}, Lcom/facebook/react/bridge/ArrayBuffer;->initHybrid(Ljava/nio/ByteBuffer;Z)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private constructor <init>(Ljava/nio/ByteBuffer;Z)V
    .locals 0

    .line 19
    invoke-direct {p0}, Lcom/facebook/jni/HybridClassBase;-><init>()V

    .line 20
    iput-object p1, p0, Lcom/facebook/react/bridge/ArrayBuffer;->buffer:Ljava/nio/ByteBuffer;

    .line 21
    iput-boolean p2, p0, Lcom/facebook/react/bridge/ArrayBuffer;->isOwningBytes:Z

    return-void
.end method

.method public synthetic constructor <init>(Ljava/nio/ByteBuffer;ZLkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 22
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/bridge/ArrayBuffer;-><init>(Ljava/nio/ByteBuffer;Z)V

    return-void
.end method

.method public static final synthetic access$initHybrid(Lcom/facebook/react/bridge/ArrayBuffer;Ljava/nio/ByteBuffer;Z)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/facebook/react/bridge/ArrayBuffer;->initHybrid(Ljava/nio/ByteBuffer;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final arrayBufferWithCopiedBytes(Lcom/facebook/react/bridge/ArrayBuffer;)Lcom/facebook/react/bridge/ArrayBuffer;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->arrayBufferWithCopiedBytes(Lcom/facebook/react/bridge/ArrayBuffer;)Lcom/facebook/react/bridge/ArrayBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final arrayBufferWithCopiedBytes(Ljava/nio/ByteBuffer;)Lcom/facebook/react/bridge/ArrayBuffer;
    .locals 1

    .line 8
    sget-object v0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->arrayBufferWithCopiedBytes(Ljava/nio/ByteBuffer;)Lcom/facebook/react/bridge/ArrayBuffer;

    move-result-object p0

    return-object p0
.end method

.method public static final arrayBufferWithCopiedBytes([B)Lcom/facebook/react/bridge/ArrayBuffer;
    .locals 1

    .line 9
    sget-object v0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->arrayBufferWithCopiedBytes([B)Lcom/facebook/react/bridge/ArrayBuffer;

    move-result-object p0

    return-object p0
.end method

.method public static final arrayBufferWithLength(I)Lcom/facebook/react/bridge/ArrayBuffer;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->arrayBufferWithLength(I)Lcom/facebook/react/bridge/ArrayBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static final arrayBufferWithOwnedBytes(Ljava/nio/ByteBuffer;)Lcom/facebook/react/bridge/ArrayBuffer;
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/bridge/ArrayBuffer;->Companion:Lcom/facebook/react/bridge/ArrayBuffer$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ArrayBuffer$Companion;->arrayBufferWithOwnedBytes(Ljava/nio/ByteBuffer;)Lcom/facebook/react/bridge/ArrayBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method private final checkBytesValid()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/bridge/ArrayBuffer;->isBytesValid()Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    if-eqz p0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const-string p0, "ArrayBuffer: the bytes of a non-owning ArrayBuffer were accessed after the method that received it returned. Copy them with ArrayBuffer.arrayBufferWithCopiedBytes() to use them later."

    .line 9
    .line 10
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private final native initHybrid(Ljava/nio/ByteBuffer;Z)V
.end method

.method private final native isBytesValid()Z
.end method


# virtual methods
.method public final getBytes()Ljava/nio/ByteBuffer;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/bridge/ArrayBuffer;->checkBytesValid()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/bridge/ArrayBuffer;->buffer:Ljava/nio/ByteBuffer;

    .line 5
    .line 6
    return-object p0
.end method

.method public final getSize()I
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/bridge/ArrayBuffer;->checkBytesValid()V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/bridge/ArrayBuffer;->buffer:Ljava/nio/ByteBuffer;

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/nio/Buffer;->capacity()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0
.end method

.method public final isOwningBytes()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/bridge/ArrayBuffer;->isOwningBytes:Z

    .line 2
    .line 3
    return p0
.end method
