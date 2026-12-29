.class public final Lcom/margelo/nitro/camera/CapturePhotoCallbacks;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/CapturePhotoCallbacks$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/CapturePhotoCallbacks$Companion;


# instance fields
.field private final onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

.field private final onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

.field private final onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

.field private final onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->Companion:Lcom/margelo/nitro/camera/CapturePhotoCallbacks$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;)V
    .locals 0

    .line 40
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 41
    iput-object p1, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 42
    iput-object p2, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 43
    iput-object p3, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 44
    iput-object p4, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    return-void
.end method

.method public constructor <init>(Lsy0;Lsy0;Lsy0;Lkotlin/jvm/functions/Function1;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            "Lsy0;",
            "Lsy0;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    const/4 v0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    new-instance v1, Lcom/margelo/nitro/camera/Func_void_java;

    .line 5
    .line 6
    invoke-direct {v1, p1}, Lcom/margelo/nitro/camera/Func_void_java;-><init>(Lsy0;)V

    .line 7
    .line 8
    .line 9
    goto :goto_0

    .line 10
    :cond_0
    move-object v1, v0

    .line 11
    :goto_0
    if-eqz p2, :cond_1

    .line 12
    .line 13
    new-instance p1, Lcom/margelo/nitro/camera/Func_void_java;

    .line 14
    .line 15
    invoke-direct {p1, p2}, Lcom/margelo/nitro/camera/Func_void_java;-><init>(Lsy0;)V

    .line 16
    .line 17
    .line 18
    goto :goto_1

    .line 19
    :cond_1
    move-object p1, v0

    .line 20
    :goto_1
    if-eqz p3, :cond_2

    .line 21
    .line 22
    new-instance p2, Lcom/margelo/nitro/camera/Func_void_java;

    .line 23
    .line 24
    invoke-direct {p2, p3}, Lcom/margelo/nitro/camera/Func_void_java;-><init>(Lsy0;)V

    .line 25
    .line 26
    .line 27
    goto :goto_2

    .line 28
    :cond_2
    move-object p2, v0

    .line 29
    :goto_2
    if-eqz p4, :cond_3

    .line 30
    .line 31
    new-instance v0, Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec__java;

    .line 32
    .line 33
    invoke-direct {v0, p4}, Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec__java;-><init>(Lkotlin/jvm/functions/Function1;)V

    .line 34
    .line 35
    .line 36
    :cond_3
    invoke-direct {p0, v1, p1, p2, v0}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;-><init>(Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;)V

    .line 37
    .line 38
    .line 39
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/CapturePhotoCallbacks;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;ILjava/lang/Object;)Lcom/margelo/nitro/camera/CapturePhotoCallbacks;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->copy(Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;)Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method private static final fromCpp(Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;)Lcom/margelo/nitro/camera/CapturePhotoCallbacks;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->Companion:Lcom/margelo/nitro/camera/CapturePhotoCallbacks$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1, p2, p3}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks$Companion;->a(Lcom/margelo/nitro/camera/CapturePhotoCallbacks$Companion;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;)Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;)Lcom/margelo/nitro/camera/CapturePhotoCallbacks;
    .locals 0

    .line 1
    new-instance p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 2
    .line 3
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;-><init>(Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void;Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 16
    .line 17
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-eqz v1, :cond_2

    .line 22
    .line 23
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 26
    .line 27
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 36
    .line 37
    invoke-static {v1, v3}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-eqz v1, :cond_2

    .line 42
    .line 43
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 44
    .line 45
    iget-object p1, p1, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 46
    .line 47
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result p0

    .line 51
    if-eqz p0, :cond_2

    .line 52
    .line 53
    return v0

    .line 54
    :cond_2
    return v2
.end method

.method public final getOnDidCapturePhoto()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnPreviewImageAvailable()Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnWillBeginCapture()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnWillCapturePhoto()Lcom/margelo/nitro/camera/Func_void;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 8
    .line 9
    filled-new-array {v0, v1, v2, p0}, [Ljava/lang/Object;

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
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillBeginCapture:Lcom/margelo/nitro/camera/Func_void;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onWillCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onDidCapturePhoto:Lcom/margelo/nitro/camera/Func_void;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/camera/CapturePhotoCallbacks;->onPreviewImageAvailable:Lcom/margelo/nitro/camera/Func_void_std__shared_ptr_margelo__nitro__image__HybridImageSpec_;

    .line 8
    .line 9
    new-instance v3, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v4, "CapturePhotoCallbacks(onWillBeginCapture="

    .line 12
    .line 13
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", onWillCapturePhoto="

    .line 20
    .line 21
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", onDidCapturePhoto="

    .line 28
    .line 29
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 30
    .line 31
    .line 32
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 33
    .line 34
    .line 35
    const-string v0, ", onPreviewImageAvailable="

    .line 36
    .line 37
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, ")"

    .line 44
    .line 45
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
