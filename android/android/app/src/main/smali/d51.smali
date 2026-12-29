.class public final Ld51;
.super Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final W:Lcom/google/mlkit/vision/barcode/common/Barcode;

.field public final X:Lxt2;


# direct methods
.method public constructor <init>(Lcom/google/mlkit/vision/barcode/common/Barcode;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/margelo/nitro/camera/barcodescanner/HybridBarcodeSpec;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 5
    .line 6
    new-instance p1, Lia;

    .line 7
    .line 8
    const/16 v0, 0x13

    .line 9
    .line 10
    invoke-direct {p1, p0, v0}, Lia;-><init>(Ljava/lang/Object;B)V

    .line 11
    .line 12
    .line 13
    new-instance v0, Lxt2;

    .line 14
    .line 15
    invoke-direct {v0, p1}, Lxt2;-><init>(Lsy0;)V

    .line 16
    .line 17
    .line 18
    iput-object v0, p0, Ld51;->X:Lxt2;

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final getBoundingBox()Lcom/margelo/nitro/camera/barcodescanner/Rect;
    .locals 10

    .line 1
    iget-object p0, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getBoundingBox()Landroid/graphics/Rect;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/Rect;

    .line 10
    .line 11
    const-wide/16 v5, 0x0

    .line 12
    .line 13
    const-wide/16 v7, 0x0

    .line 14
    .line 15
    const-wide/16 v1, 0x0

    .line 16
    .line 17
    const-wide/16 v3, 0x0

    .line 18
    .line 19
    invoke-direct/range {v0 .. v8}, Lcom/margelo/nitro/camera/barcodescanner/Rect;-><init>(DDDD)V

    .line 20
    .line 21
    .line 22
    return-object v0

    .line 23
    :cond_0
    new-instance v1, Lcom/margelo/nitro/camera/barcodescanner/Rect;

    .line 24
    .line 25
    iget v0, p0, Landroid/graphics/Rect;->left:I

    .line 26
    .line 27
    int-to-double v2, v0

    .line 28
    iget v0, p0, Landroid/graphics/Rect;->right:I

    .line 29
    .line 30
    int-to-double v4, v0

    .line 31
    iget v0, p0, Landroid/graphics/Rect;->top:I

    .line 32
    .line 33
    int-to-double v6, v0

    .line 34
    iget p0, p0, Landroid/graphics/Rect;->bottom:I

    .line 35
    .line 36
    int-to-double v8, p0

    .line 37
    invoke-direct/range {v1 .. v9}, Lcom/margelo/nitro/camera/barcodescanner/Rect;-><init>(DDDD)V

    .line 38
    .line 39
    .line 40
    return-object v1
.end method

.method public final getCornerPoints()[Lcom/margelo/nitro/camera/barcodescanner/Point;
    .locals 10

    .line 1
    iget-object p0, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getCornerPoints()[Landroid/graphics/Point;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const/4 v0, 0x0

    .line 8
    if-nez p0, :cond_0

    .line 9
    .line 10
    new-array p0, v0, [Lcom/margelo/nitro/camera/barcodescanner/Point;

    .line 11
    .line 12
    return-object p0

    .line 13
    :cond_0
    new-instance v1, Ljava/util/ArrayList;

    .line 14
    .line 15
    array-length v2, p0

    .line 16
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 17
    .line 18
    .line 19
    array-length v2, p0

    .line 20
    move v3, v0

    .line 21
    :goto_0
    if-ge v3, v2, :cond_1

    .line 22
    .line 23
    aget-object v4, p0, v3

    .line 24
    .line 25
    new-instance v5, Lcom/margelo/nitro/camera/barcodescanner/Point;

    .line 26
    .line 27
    iget v6, v4, Landroid/graphics/Point;->x:I

    .line 28
    .line 29
    int-to-double v6, v6

    .line 30
    iget v4, v4, Landroid/graphics/Point;->y:I

    .line 31
    .line 32
    int-to-double v8, v4

    .line 33
    invoke-direct {v5, v6, v7, v8, v9}, Lcom/margelo/nitro/camera/barcodescanner/Point;-><init>(DD)V

    .line 34
    .line 35
    .line 36
    invoke-interface {v1, v5}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 37
    .line 38
    .line 39
    add-int/lit8 v3, v3, 0x1

    .line 40
    .line 41
    goto :goto_0

    .line 42
    :cond_1
    new-array p0, v0, [Lcom/margelo/nitro/camera/barcodescanner/Point;

    .line 43
    .line 44
    invoke-interface {v1, p0}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    check-cast p0, [Lcom/margelo/nitro/camera/barcodescanner/Point;

    .line 49
    .line 50
    return-object p0
.end method

.method public final getDisplayValue()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getDisplayValue()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getFormat()Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->Companion:Lrg;

    .line 2
    .line 3
    iget-object p0, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getFormat()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    sparse-switch p0, :sswitch_data_0

    .line 13
    .line 14
    .line 15
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->UNKNOWN:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 16
    .line 17
    return-object p0

    .line 18
    :sswitch_0
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->AZTEC:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 19
    .line 20
    return-object p0

    .line 21
    :sswitch_1
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->PDF_417:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 22
    .line 23
    return-object p0

    .line 24
    :sswitch_2
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->UPC_E:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 25
    .line 26
    return-object p0

    .line 27
    :sswitch_3
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->UPC_A:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 28
    .line 29
    return-object p0

    .line 30
    :sswitch_4
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->QR_CODE:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 31
    .line 32
    return-object p0

    .line 33
    :sswitch_5
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->ITF:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 34
    .line 35
    return-object p0

    .line 36
    :sswitch_6
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->EAN_8:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 37
    .line 38
    return-object p0

    .line 39
    :sswitch_7
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->EAN_13:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 40
    .line 41
    return-object p0

    .line 42
    :sswitch_8
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->DATA_MATRIX:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 43
    .line 44
    return-object p0

    .line 45
    :sswitch_9
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->CODABAR:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 46
    .line 47
    return-object p0

    .line 48
    :sswitch_a
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->CODE_93:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 49
    .line 50
    return-object p0

    .line 51
    :sswitch_b
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->CODE_39:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 52
    .line 53
    return-object p0

    .line 54
    :sswitch_c
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->CODE_128:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 55
    .line 56
    return-object p0

    .line 57
    :sswitch_d
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;->UNKNOWN:Lcom/margelo/nitro/camera/barcodescanner/BarcodeFormat;

    .line 58
    .line 59
    return-object p0

    .line 60
    nop

    .line 61
    :sswitch_data_0
    .sparse-switch
        -0x1 -> :sswitch_d
        0x1 -> :sswitch_c
        0x2 -> :sswitch_b
        0x4 -> :sswitch_a
        0x8 -> :sswitch_9
        0x10 -> :sswitch_8
        0x20 -> :sswitch_7
        0x40 -> :sswitch_6
        0x80 -> :sswitch_5
        0x100 -> :sswitch_4
        0x200 -> :sswitch_3
        0x400 -> :sswitch_2
        0x800 -> :sswitch_1
        0x1000 -> :sswitch_0
    .end sparse-switch
.end method

.method public final getRawBytes()Lcom/margelo/nitro/core/ArrayBuffer;
    .locals 0

    .line 1
    iget-object p0, p0, Ld51;->X:Lxt2;

    .line 2
    .line 3
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/margelo/nitro/core/ArrayBuffer;

    .line 8
    .line 9
    return-object p0
.end method

.method public final getRawValue()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getRawValue()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final getValueType()Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->Companion:Lug;

    .line 2
    .line 3
    iget-object p0, p0, Ld51;->W:Lcom/google/mlkit/vision/barcode/common/Barcode;

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/google/mlkit/vision/barcode/common/Barcode;->getValueType()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    packed-switch p0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->UNKNOWN:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 16
    .line 17
    return-object p0

    .line 18
    :pswitch_0
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->DRIVER_LICENSE:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 19
    .line 20
    return-object p0

    .line 21
    :pswitch_1
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->CALENDAR_EVENT:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 22
    .line 23
    return-object p0

    .line 24
    :pswitch_2
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->GEO:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 25
    .line 26
    return-object p0

    .line 27
    :pswitch_3
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->WIFI:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 28
    .line 29
    return-object p0

    .line 30
    :pswitch_4
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->URL:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 31
    .line 32
    return-object p0

    .line 33
    :pswitch_5
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->TEXT:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 34
    .line 35
    return-object p0

    .line 36
    :pswitch_6
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->SMS:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 37
    .line 38
    return-object p0

    .line 39
    :pswitch_7
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->PRODUCT:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 40
    .line 41
    return-object p0

    .line 42
    :pswitch_8
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->PHONE:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 43
    .line 44
    return-object p0

    .line 45
    :pswitch_9
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->ISBN:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 46
    .line 47
    return-object p0

    .line 48
    :pswitch_a
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->EMAIL:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 49
    .line 50
    return-object p0

    .line 51
    :pswitch_b
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->CONTACT_INFO:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 52
    .line 53
    return-object p0

    .line 54
    :pswitch_c
    sget-object p0, Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;->UNKNOWN:Lcom/margelo/nitro/camera/barcodescanner/BarcodeValueType;

    .line 55
    .line 56
    return-object p0

    .line 57
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
