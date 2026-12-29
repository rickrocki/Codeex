.class public abstract Lsg;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static final a(Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;)V
    .locals 8

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    array-length v1, p1

    .line 4
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 5
    .line 6
    .line 7
    array-length v1, p1

    .line 8
    const/4 v2, 0x0

    .line 9
    move v3, v2

    .line 10
    :goto_0
    const/4 v4, 0x1

    .line 11
    if-ge v3, v1, :cond_0

    .line 12
    .line 13
    aget-object v5, p1, v3

    .line 14
    .line 15
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    sget-object v6, Lpo1;->a:[I

    .line 19
    .line 20
    invoke-virtual {v5}, Ljava/lang/Enum;->ordinal()I

    .line 21
    .line 22
    .line 23
    move-result v7

    .line 24
    aget v6, v6, v7

    .line 25
    .line 26
    packed-switch v6, :pswitch_data_0

    .line 27
    .line 28
    .line 29
    invoke-static {v5}, Loy3;->c(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    const/4 p0, 0x0

    .line 33
    throw p0

    .line 34
    :pswitch_0
    move v4, v2

    .line 35
    goto :goto_1

    .line 36
    :pswitch_1
    const/16 v4, 0x1000

    .line 37
    .line 38
    goto :goto_1

    .line 39
    :pswitch_2
    const/16 v4, 0x800

    .line 40
    .line 41
    goto :goto_1

    .line 42
    :pswitch_3
    const/16 v4, 0x400

    .line 43
    .line 44
    goto :goto_1

    .line 45
    :pswitch_4
    const/16 v4, 0x200

    .line 46
    .line 47
    goto :goto_1

    .line 48
    :pswitch_5
    const/16 v4, 0x100

    .line 49
    .line 50
    goto :goto_1

    .line 51
    :pswitch_6
    const/16 v4, 0x80

    .line 52
    .line 53
    goto :goto_1

    .line 54
    :pswitch_7
    const/16 v4, 0x40

    .line 55
    .line 56
    goto :goto_1

    .line 57
    :pswitch_8
    const/16 v4, 0x20

    .line 58
    .line 59
    goto :goto_1

    .line 60
    :pswitch_9
    const/16 v4, 0x10

    .line 61
    .line 62
    goto :goto_1

    .line 63
    :pswitch_a
    const/16 v4, 0x8

    .line 64
    .line 65
    goto :goto_1

    .line 66
    :pswitch_b
    const/4 v4, 0x4

    .line 67
    goto :goto_1

    .line 68
    :pswitch_c
    const/4 v4, 0x2

    .line 69
    :goto_1
    :pswitch_d
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    add-int/lit8 v3, v3, 0x1

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_0
    invoke-static {v0}, Lp20;->V(Ljava/util/AbstractList;)[I

    .line 80
    .line 81
    .line 82
    move-result-object p1

    .line 83
    array-length v0, p1

    .line 84
    if-eqz v0, :cond_2

    .line 85
    .line 86
    array-length v0, p1

    .line 87
    if-eqz v0, :cond_1

    .line 88
    .line 89
    aget v0, p1, v2

    .line 90
    .line 91
    array-length v1, p1

    .line 92
    array-length v2, p1

    .line 93
    invoke-static {v1, v2}, Lbv3;->a(II)V

    .line 94
    .line 95
    .line 96
    invoke-static {p1, v4, v1}, Ljava/util/Arrays;->copyOfRange([III)[I

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 101
    .line 102
    .line 103
    array-length v1, p1

    .line 104
    invoke-static {p1, v1}, Ljava/util/Arrays;->copyOf([II)[I

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    invoke-virtual {p0, v0, p1}, Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;->setBarcodeFormats(I[I)Lcom/google/mlkit/vision/barcode/BarcodeScannerOptions$Builder;

    .line 109
    .line 110
    .line 111
    return-void

    .line 112
    :cond_1
    new-instance p0, Ljava/util/NoSuchElementException;

    .line 113
    .line 114
    const-string p1, "Array is empty."

    .line 115
    .line 116
    invoke-direct {p0, p1}, Ljava/util/NoSuchElementException;-><init>(Ljava/lang/String;)V

    .line 117
    .line 118
    .line 119
    throw p0

    .line 120
    :cond_2
    const-string p0, "Target barcodeFormats cannot be empty!"

    .line 121
    .line 122
    invoke-static {p0}, Lw41;->d(Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    return-void

    .line 126
    nop

    .line 127
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_d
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
