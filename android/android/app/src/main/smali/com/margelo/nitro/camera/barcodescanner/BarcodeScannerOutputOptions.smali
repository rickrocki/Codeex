.class public final Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions$Companion;


# instance fields
.field private final barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field private final onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

.field private final onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

.field private final outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->Companion:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;)V
    .locals 0

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 25
    iput-object p1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 26
    iput-object p2, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 27
    iput-object p3, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 28
    iput-object p4, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    return-void
.end method

.method public constructor <init>([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "([",
            "Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;",
            "Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec___java;

    .line 11
    .line 12
    invoke-direct {v0, p3}, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec___java;-><init>(Lkotlin/jvm/functions/Function1;)V

    .line 13
    .line 14
    .line 15
    new-instance p3, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr_java;

    .line 16
    .line 17
    invoke-direct {p3, p4}, Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr_java;-><init>(Lkotlin/jvm/functions/Function1;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, p1, p2, v0, p3}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;-><init>([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;ILjava/lang/Object;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x1

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x2

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    iget-object p2, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p6, p5, 0x4

    .line 14
    .line 15
    if-eqz p6, :cond_2

    .line 16
    .line 17
    iget-object p3, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p5, p5, 0x8

    .line 20
    .line 21
    if-eqz p5, :cond_3

    .line 22
    .line 23
    iget-object p4, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    .line 24
    .line 25
    :cond_3
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->copy([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0
.end method

.method private static final fromCpp([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->Companion:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0, p1, p2, p3}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions$Companion;->a(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions$Companion;[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method


# virtual methods
.method public final component1()[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 11
    .line 12
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;-><init>([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;)V

    .line 13
    .line 14
    .line 15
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
    instance-of v1, p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 24
    .line 25
    iget-object v3, p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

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
    iget-object v1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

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
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    .line 44
    .line 45
    iget-object p1, p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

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

.method public final getBarcodeFormats()[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnBarcodeScanned()Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnError()Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOutputResolution()Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 4
    .line 5
    iget-object v2, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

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
    iget-object v0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    invoke-static {v0}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    iget-object v1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->outputResolution:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputResolution;

    .line 8
    .line 9
    iget-object v2, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onBarcodeScanned:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__vector_std__shared_ptr_HybridBarcodeSpec__;

    .line 10
    .line 11
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOutputOptions;->onError:Lcom/margelo/nitro/camera/barcodescanner/Func_void_std__exception_ptr;

    .line 12
    .line 13
    new-instance v3, Ljava/lang/StringBuilder;

    .line 14
    .line 15
    const-string v4, "BarcodeScannerOutputOptions(barcodeFormats="

    .line 16
    .line 17
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v0, ", outputResolution="

    .line 24
    .line 25
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 29
    .line 30
    .line 31
    const-string v0, ", onBarcodeScanned="

    .line 32
    .line 33
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    const-string v0, ", onError="

    .line 40
    .line 41
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 42
    .line 43
    .line 44
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    const-string p0, ")"

    .line 48
    .line 49
    invoke-virtual {v3, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    return-object p0
.end method
