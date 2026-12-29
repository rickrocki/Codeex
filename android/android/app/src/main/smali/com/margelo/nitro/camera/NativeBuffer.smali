.class public final Lcom/margelo/nitro/camera/NativeBuffer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/NativeBuffer$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/NativeBuffer$Companion;


# instance fields
.field private final pointer:J

.field private final release:Lcom/margelo/nitro/camera/Func_void;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/NativeBuffer$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/NativeBuffer;->Companion:Lcom/margelo/nitro/camera/NativeBuffer$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(JLcom/margelo/nitro/camera/Func_void;)V
    .locals 0

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 14
    iput-wide p1, p0, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 15
    iput-object p3, p0, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    return-void
.end method

.method private constructor <init>(JLsy0;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(J",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/margelo/nitro/camera/Func_void_java;

    .line 5
    .line 6
    invoke-direct {v0, p3}, Lcom/margelo/nitro/camera/Func_void_java;-><init>(Lsy0;)V

    .line 7
    .line 8
    .line 9
    invoke-direct {p0, p1, p2, v0}, Lcom/margelo/nitro/camera/NativeBuffer;-><init>(JLcom/margelo/nitro/camera/Func_void;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public synthetic constructor <init>(JLsy0;Lkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 0

    .line 16
    invoke-direct {p0, p1, p2, p3}, Lcom/margelo/nitro/camera/NativeBuffer;-><init>(JLsy0;)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/NativeBuffer;JLcom/margelo/nitro/camera/Func_void;ILjava/lang/Object;)Lcom/margelo/nitro/camera/NativeBuffer;
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x1

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    iget-wide p1, p0, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p4, p4, 0x2

    .line 8
    .line 9
    if-eqz p4, :cond_1

    .line 10
    .line 11
    iget-object p3, p0, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    .line 12
    .line 13
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lcom/margelo/nitro/camera/NativeBuffer;->copy(JLcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/NativeBuffer;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0
.end method

.method private static final fromCpp(JLcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/NativeBuffer;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/NativeBuffer;->Companion:Lcom/margelo/nitro/camera/NativeBuffer$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1, p2}, Lcom/margelo/nitro/camera/NativeBuffer$Companion;->a(Lcom/margelo/nitro/camera/NativeBuffer$Companion;JLcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/NativeBuffer;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component2()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(JLcom/margelo/nitro/camera/Func_void;)Lcom/margelo/nitro/camera/NativeBuffer;
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/NativeBuffer;

    .line 5
    .line 6
    invoke-direct {p0, p1, p2, p3}, Lcom/margelo/nitro/camera/NativeBuffer;-><init>(JLcom/margelo/nitro/camera/Func_void;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 5

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/margelo/nitro/camera/NativeBuffer;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    iget-wide v3, p0, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 12
    .line 13
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    check-cast p1, Lcom/margelo/nitro/camera/NativeBuffer;

    .line 18
    .line 19
    iget-wide v3, p1, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 20
    .line 21
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_2

    .line 30
    .line 31
    iget-object p0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    .line 32
    .line 33
    iget-object p1, p1, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    .line 34
    .line 35
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-eqz p0, :cond_2

    .line 40
    .line 41
    return v0

    .line 42
    :cond_2
    return v2
.end method

.method public final getPointer()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getRelease()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 2
    .line 3
    invoke-static {v0, v1}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    .line 8
    .line 9
    filled-new-array {v0, p0}, [Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 4

    .line 1
    iget-wide v0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->pointer:J

    .line 2
    .line 3
    iget-object p0, p0, Lcom/margelo/nitro/camera/NativeBuffer;->release:Lcom/margelo/nitro/camera/Func_void;

    .line 4
    .line 5
    new-instance v2, Ljava/lang/StringBuilder;

    .line 6
    .line 7
    const-string v3, "NativeBuffer(pointer="

    .line 8
    .line 9
    invoke-direct {v2, v3}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 13
    .line 14
    .line 15
    const-string v0, ", release="

    .line 16
    .line 17
    invoke-virtual {v2, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string p0, ")"

    .line 24
    .line 25
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p0

    .line 32
    return-object p0
.end method
