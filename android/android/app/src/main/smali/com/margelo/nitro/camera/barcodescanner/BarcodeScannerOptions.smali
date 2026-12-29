.class public final Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions$Companion;


# instance fields
.field private final barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions$Companion;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->Companion:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions$Companion;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic copy$default(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;ILjava/lang/Object;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;
    .locals 0

    .line 1
    and-int/lit8 p2, p2, 0x1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p0, p1}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->copy([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method private static final fromCpp([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->Companion:Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions$Companion;

    .line 2
    .line 3
    invoke-static {v0, p0}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions$Companion;->a(Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions$Companion;[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;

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
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;-><init>([Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 1

    .line 1
    if-ne p0, p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x1

    .line 4
    return p0

    .line 5
    :cond_0
    instance-of v0, p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;

    .line 6
    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 12
    .line 13
    check-cast p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;

    .line 14
    .line 15
    iget-object p1, p1, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 16
    .line 17
    invoke-static {p0, p1}, Ljava/util/Objects;->deepEquals(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    return p0
.end method

.method public final getBarcodeFormats()[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-static {p0}, Ljava/util/Arrays;->deepHashCode([Ljava/lang/Object;)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeScannerOptions;->barcodeFormats:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    invoke-static {p0}, Ljava/util/Arrays;->toString([Ljava/lang/Object;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string v0, "BarcodeScannerOptions(barcodeFormats="

    .line 8
    .line 9
    const-string v1, ")"

    .line 10
    .line 11
    invoke-static {v0, p0, v1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method
