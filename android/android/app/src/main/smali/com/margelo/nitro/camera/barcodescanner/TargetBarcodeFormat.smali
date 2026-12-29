.class public final enum Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;
.super Ljava/lang/Enum;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/Signature;
    value = {
        "Ljava/lang/Enum<",
        "Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;",
        ">;"
    }
.end annotation


# static fields
.field private static final synthetic $ENTRIES:Lkotlin/enums/EnumEntries;

.field private static final synthetic $VALUES:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum ALL_FORMATS:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum AZTEC:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum CODABAR:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum CODE_128:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum CODE_39:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum CODE_93:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final Companion:Ltu2;

.field public static final enum DATA_MATRIX:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum EAN_13:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum EAN_8:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum ITF:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum PDF_417:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum QR_CODE:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum UPC_A:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

.field public static final enum UPC_E:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;


# instance fields
.field private final value:I


# direct methods
.method private static final synthetic $values()[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;
    .locals 14

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODE_128:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    sget-object v1, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODE_39:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 4
    .line 5
    sget-object v2, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODE_93:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 6
    .line 7
    sget-object v3, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODABAR:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 8
    .line 9
    sget-object v4, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->DATA_MATRIX:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 10
    .line 11
    sget-object v5, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->EAN_13:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 12
    .line 13
    sget-object v6, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->EAN_8:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 14
    .line 15
    sget-object v7, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->ITF:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 16
    .line 17
    sget-object v8, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->QR_CODE:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 18
    .line 19
    sget-object v9, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->UPC_A:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 20
    .line 21
    sget-object v10, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->UPC_E:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 22
    .line 23
    sget-object v11, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->PDF_417:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 24
    .line 25
    sget-object v12, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->AZTEC:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 26
    .line 27
    sget-object v13, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->ALL_FORMATS:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 28
    .line 29
    filled-new-array/range {v0 .. v13}, [Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    return-object v0
.end method

.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    const-string v1, "CODE_128"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODE_128:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 10
    .line 11
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 12
    .line 13
    const-string v1, "CODE_39"

    .line 14
    .line 15
    const/4 v2, 0x1

    .line 16
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODE_39:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 20
    .line 21
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 22
    .line 23
    const-string v1, "CODE_93"

    .line 24
    .line 25
    const/4 v2, 0x2

    .line 26
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 27
    .line 28
    .line 29
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODE_93:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 30
    .line 31
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 32
    .line 33
    const-string v1, "CODABAR"

    .line 34
    .line 35
    const/4 v2, 0x3

    .line 36
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 37
    .line 38
    .line 39
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->CODABAR:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 40
    .line 41
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 42
    .line 43
    const-string v1, "DATA_MATRIX"

    .line 44
    .line 45
    const/4 v2, 0x4

    .line 46
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 47
    .line 48
    .line 49
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->DATA_MATRIX:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 50
    .line 51
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 52
    .line 53
    const-string v1, "EAN_13"

    .line 54
    .line 55
    const/4 v2, 0x5

    .line 56
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 57
    .line 58
    .line 59
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->EAN_13:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 60
    .line 61
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 62
    .line 63
    const-string v1, "EAN_8"

    .line 64
    .line 65
    const/4 v2, 0x6

    .line 66
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 67
    .line 68
    .line 69
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->EAN_8:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 70
    .line 71
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 72
    .line 73
    const-string v1, "ITF"

    .line 74
    .line 75
    const/4 v2, 0x7

    .line 76
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 77
    .line 78
    .line 79
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->ITF:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 80
    .line 81
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 82
    .line 83
    const-string v1, "QR_CODE"

    .line 84
    .line 85
    const/16 v2, 0x8

    .line 86
    .line 87
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 88
    .line 89
    .line 90
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->QR_CODE:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 91
    .line 92
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 93
    .line 94
    const-string v1, "UPC_A"

    .line 95
    .line 96
    const/16 v2, 0x9

    .line 97
    .line 98
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 99
    .line 100
    .line 101
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->UPC_A:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 102
    .line 103
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 104
    .line 105
    const-string v1, "UPC_E"

    .line 106
    .line 107
    const/16 v2, 0xa

    .line 108
    .line 109
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 110
    .line 111
    .line 112
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->UPC_E:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 113
    .line 114
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 115
    .line 116
    const-string v1, "PDF_417"

    .line 117
    .line 118
    const/16 v2, 0xb

    .line 119
    .line 120
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 121
    .line 122
    .line 123
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->PDF_417:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 124
    .line 125
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 126
    .line 127
    const-string v1, "AZTEC"

    .line 128
    .line 129
    const/16 v2, 0xc

    .line 130
    .line 131
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 132
    .line 133
    .line 134
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->AZTEC:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 135
    .line 136
    new-instance v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 137
    .line 138
    const-string v1, "ALL_FORMATS"

    .line 139
    .line 140
    const/16 v2, 0xd

    .line 141
    .line 142
    invoke-direct {v0, v1, v2, v2}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;-><init>(Ljava/lang/String;II)V

    .line 143
    .line 144
    .line 145
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->ALL_FORMATS:Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 146
    .line 147
    invoke-static {}, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->$values()[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 148
    .line 149
    .line 150
    move-result-object v0

    .line 151
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->$VALUES:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 152
    .line 153
    invoke-static {v0}, Lg04;->a([Ljava/lang/Enum;)Ljn0;

    .line 154
    .line 155
    .line 156
    move-result-object v0

    .line 157
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 158
    .line 159
    new-instance v0, Ltu2;

    .line 160
    .line 161
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 162
    .line 163
    .line 164
    sput-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->Companion:Ltu2;

    .line 165
    .line 166
    return-void
.end method

.method private constructor <init>(Ljava/lang/String;II)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(I)V"
        }
    .end annotation

    .line 1
    invoke-direct {p0, p1, p2}, Ljava/lang/Enum;-><init>(Ljava/lang/String;I)V

    .line 2
    .line 3
    .line 4
    iput p3, p0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->value:I

    .line 5
    .line 6
    return-void
.end method

.method public static getEntries()Lkotlin/enums/EnumEntries;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/enums/EnumEntries;"
        }
    .end annotation

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->$ENTRIES:Lkotlin/enums/EnumEntries;

    .line 2
    .line 3
    return-object v0
.end method

.method public static valueOf(Ljava/lang/String;)Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;
    .locals 1

    .line 1
    const-class v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    invoke-static {v0, p0}, Ljava/lang/Enum;->valueOf(Ljava/lang/Class;Ljava/lang/String;)Ljava/lang/Enum;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 8
    .line 9
    return-object p0
.end method

.method public static values()[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;
    .locals 1

    .line 1
    sget-object v0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->$VALUES:[Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->clone()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, [Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;

    .line 8
    .line 9
    return-object v0
.end method


# virtual methods
.method public final getValue()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/margelo/nitro/camera/barcodescanner/TargetBarcodeFormat;->value:I

    .line 2
    .line 3
    return p0
.end method
