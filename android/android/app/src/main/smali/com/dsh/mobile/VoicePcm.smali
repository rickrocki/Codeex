.class public final Lcom/dsh/mobile/VoicePcm;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/dsh/mobile/VoicePcm;

.field public static final MAX_SECONDS:I = 0x12c

.field public static final SAMPLE_RATE:I = 0x3e80


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/VoicePcm;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/VoicePcm;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/VoicePcm;->INSTANCE:Lcom/dsh/mobile/VoicePcm;

    .line 7
    .line 8
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final ascii([BII)Ljava/lang/String;
    .locals 1

    .line 1
    if-ltz p2, :cond_0

    .line 2
    .line 3
    add-int p0, p2, p3

    .line 4
    .line 5
    array-length v0, p1

    .line 6
    if-gt p0, v0, :cond_0

    .line 7
    .line 8
    new-instance p0, Ljava/lang/String;

    .line 9
    .line 10
    sget-object v0, Lr00;->b:Ljava/nio/charset/Charset;

    .line 11
    .line 12
    invoke-direct {p0, p1, p2, p3, v0}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 13
    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    const-string p0, ""

    .line 17
    .line 18
    return-object p0
.end method

.method public static synthetic pcm16ToFloat$default(Lcom/dsh/mobile/VoicePcm;[BIIILjava/lang/Object;)[F
    .locals 0

    .line 1
    and-int/lit8 p5, p4, 0x2

    .line 2
    .line 3
    if-eqz p5, :cond_0

    .line 4
    .line 5
    const/4 p2, 0x0

    .line 6
    :cond_0
    and-int/lit8 p4, p4, 0x4

    .line 7
    .line 8
    if-eqz p4, :cond_1

    .line 9
    .line 10
    array-length p3, p1

    .line 11
    sub-int/2addr p3, p2

    .line 12
    :cond_1
    invoke-virtual {p0, p1, p2, p3}, Lcom/dsh/mobile/VoicePcm;->pcm16ToFloat([BII)[F

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0
.end method


# virtual methods
.method public final floatToPcm16([F)[B
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    array-length p0, p1

    .line 5
    shl-int/lit8 p0, p0, 0x1

    .line 6
    .line 7
    new-array p0, p0, [B

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    :goto_0
    array-length v1, p1

    .line 11
    if-ge v0, v1, :cond_0

    .line 12
    .line 13
    aget v1, p1, v0

    .line 14
    .line 15
    const/high16 v2, -0x40800000    # -1.0f

    .line 16
    .line 17
    const/high16 v3, 0x3f800000    # 1.0f

    .line 18
    .line 19
    invoke-static {v1, v2, v3}, Lhw3;->b(FFF)F

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    const v2, 0x46fffe00    # 32767.0f

    .line 24
    .line 25
    .line 26
    mul-float/2addr v1, v2

    .line 27
    float-to-int v1, v1

    .line 28
    int-to-short v1, v1

    .line 29
    shl-int/lit8 v2, v0, 0x1

    .line 30
    .line 31
    and-int/lit16 v3, v1, 0xff

    .line 32
    .line 33
    int-to-byte v3, v3

    .line 34
    aput-byte v3, p0, v2

    .line 35
    .line 36
    add-int/lit8 v2, v2, 0x1

    .line 37
    .line 38
    shr-int/lit8 v1, v1, 0x8

    .line 39
    .line 40
    and-int/lit16 v1, v1, 0xff

    .line 41
    .line 42
    int-to-byte v1, v1

    .line 43
    aput-byte v1, p0, v2

    .line 44
    .line 45
    add-int/lit8 v0, v0, 0x1

    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_0
    return-object p0
.end method

.method public final hasPunctuation(Ljava/lang/String;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    const/4 v0, 0x0

    .line 9
    move v1, v0

    .line 10
    :goto_0
    if-ge v1, p0, :cond_1

    .line 11
    .line 12
    invoke-virtual {p1, v1}, Ljava/lang/String;->charAt(I)C

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    const-string v3, "\uff0c\u3002\uff01\uff1f\uff1b\uff1a\u3001,.!?;:"

    .line 17
    .line 18
    invoke-static {v3, v2}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    if-eqz v2, :cond_0

    .line 23
    .line 24
    const/4 p0, 0x1

    .line 25
    return p0

    .line 26
    :cond_0
    add-int/lit8 v1, v1, 0x1

    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_1
    return v0
.end method

.method public final pcm16ToFloat([BII)[F
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    array-length p0, p1

    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-static {p2, v0, p0}, Lhw3;->c(III)I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    array-length p2, p1

    .line 11
    sub-int/2addr p2, p0

    .line 12
    if-gez p2, :cond_0

    .line 13
    .line 14
    move p2, v0

    .line 15
    :cond_0
    if-gez p3, :cond_1

    .line 16
    .line 17
    move p3, v0

    .line 18
    :cond_1
    invoke-static {p3, p2}, Ljava/lang/Math;->min(II)I

    .line 19
    .line 20
    .line 21
    move-result p2

    .line 22
    div-int/lit8 p2, p2, 0x2

    .line 23
    .line 24
    shl-int/lit8 p2, p2, 0x1

    .line 25
    .line 26
    div-int/lit8 p3, p2, 0x2

    .line 27
    .line 28
    new-array p3, p3, [F

    .line 29
    .line 30
    :goto_0
    if-ge v0, p2, :cond_2

    .line 31
    .line 32
    add-int v1, p0, v0

    .line 33
    .line 34
    aget-byte v2, p1, v1

    .line 35
    .line 36
    and-int/lit16 v2, v2, 0xff

    .line 37
    .line 38
    add-int/lit8 v1, v1, 0x1

    .line 39
    .line 40
    aget-byte v1, p1, v1

    .line 41
    .line 42
    div-int/lit8 v3, v0, 0x2

    .line 43
    .line 44
    shl-int/lit8 v1, v1, 0x8

    .line 45
    .line 46
    or-int/2addr v1, v2

    .line 47
    int-to-short v1, v1

    .line 48
    int-to-float v1, v1

    .line 49
    const/high16 v2, 0x47000000    # 32768.0f

    .line 50
    .line 51
    div-float/2addr v1, v2

    .line 52
    aput v1, p3, v3

    .line 53
    .line 54
    add-int/lit8 v0, v0, 0x2

    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_2
    return-object p3
.end method

.method public final readAudio(Ljava/io/File;)Lcom/dsh/mobile/VoiceAudio;
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/io/File;->isFile()Z

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    const-string v1, "voice_ondevice_audio_invalid"

    .line 9
    .line 10
    if-eqz v0, :cond_3

    .line 11
    .line 12
    invoke-static {p1}, Lgs0;->d(Ljava/io/File;)[B

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    array-length v0, v3

    .line 17
    const v2, 0x928c00

    .line 18
    .line 19
    .line 20
    if-gt v0, v2, :cond_2

    .line 21
    .line 22
    array-length v0, v3

    .line 23
    const/16 v2, 0xc

    .line 24
    .line 25
    if-lt v0, v2, :cond_0

    .line 26
    .line 27
    const/4 v0, 0x0

    .line 28
    const/4 v2, 0x4

    .line 29
    invoke-direct {p0, v3, v0, v2}, Lcom/dsh/mobile/VoicePcm;->ascii([BII)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v0

    .line 33
    const-string v4, "RIFF"

    .line 34
    .line 35
    invoke-static {v0, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v0

    .line 39
    if-eqz v0, :cond_0

    .line 40
    .line 41
    const/16 v0, 0x8

    .line 42
    .line 43
    invoke-direct {p0, v3, v0, v2}, Lcom/dsh/mobile/VoicePcm;->ascii([BII)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v0

    .line 47
    const-string v2, "WAVE"

    .line 48
    .line 49
    invoke-static {v0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v0

    .line 53
    if-eqz v0, :cond_0

    .line 54
    .line 55
    invoke-virtual {p0, v3}, Lcom/dsh/mobile/VoicePcm;->readWavBytes([B)Lcom/dsh/mobile/VoiceAudio;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    return-object p0

    .line 60
    :cond_0
    invoke-static {p1}, Lgs0;->c(Ljava/io/File;)Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    const-string v2, "pcm"

    .line 65
    .line 66
    invoke-virtual {v0, v2}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 67
    .line 68
    .line 69
    move-result v0

    .line 70
    if-nez v0, :cond_1

    .line 71
    .line 72
    invoke-static {p1}, Lgs0;->c(Ljava/io/File;)Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    const-string v0, "raw"

    .line 77
    .line 78
    invoke-virtual {p1, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 79
    .line 80
    .line 81
    move-result p1

    .line 82
    if-nez p1, :cond_1

    .line 83
    .line 84
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 85
    .line 86
    const-string p1, "\u53ea\u8ba4 16k/16bit/\u5355\u58f0\u9053 WAV \u6216\u88f8 PCM16"

    .line 87
    .line 88
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    throw p0

    .line 92
    :cond_1
    new-instance p1, Lcom/dsh/mobile/VoiceAudio;

    .line 93
    .line 94
    const/4 v6, 0x6

    .line 95
    const/4 v7, 0x0

    .line 96
    const/4 v4, 0x0

    .line 97
    const/4 v5, 0x0

    .line 98
    move-object v2, p0

    .line 99
    invoke-static/range {v2 .. v7}, Lcom/dsh/mobile/VoicePcm;->pcm16ToFloat$default(Lcom/dsh/mobile/VoicePcm;[BIIILjava/lang/Object;)[F

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    const/16 v0, 0x3e80

    .line 104
    .line 105
    invoke-direct {p1, p0, v0}, Lcom/dsh/mobile/VoiceAudio;-><init>([FI)V

    .line 106
    .line 107
    .line 108
    return-object p1

    .line 109
    :cond_2
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 110
    .line 111
    const-string p1, "\u97f3\u9891\u8d85\u8fc7 300 \u79d2\u4e0a\u9650"

    .line 112
    .line 113
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    throw p0

    .line 117
    :cond_3
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 118
    .line 119
    const-string p1, "\u97f3\u9891\u6587\u4ef6\u4e0d\u5b58\u5728"

    .line 120
    .line 121
    invoke-direct {p0, v1, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 122
    .line 123
    .line 124
    throw p0
.end method

.method public final readWavBytes([B)Lcom/dsh/mobile/VoiceAudio;
    .locals 14

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    array-length v0, p1

    .line 5
    const/16 v1, 0x2c

    .line 6
    .line 7
    const-string v2, "voice_ondevice_audio_invalid"

    .line 8
    .line 9
    if-lt v0, v1, :cond_6

    .line 10
    .line 11
    invoke-static {p1}, Ljava/nio/ByteBuffer;->wrap([B)Ljava/nio/ByteBuffer;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    sget-object v1, Ljava/nio/ByteOrder;->LITTLE_ENDIAN:Ljava/nio/ByteOrder;

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Ljava/nio/ByteBuffer;->order(Ljava/nio/ByteOrder;)Ljava/nio/ByteBuffer;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    const/4 v1, -0x1

    .line 22
    const/16 v3, 0xc

    .line 23
    .line 24
    const/4 v4, 0x0

    .line 25
    move v5, v4

    .line 26
    move v6, v5

    .line 27
    move v7, v6

    .line 28
    move v8, v7

    .line 29
    move v4, v3

    .line 30
    move v3, v1

    .line 31
    :goto_0
    add-int/lit8 v9, v4, 0x8

    .line 32
    .line 33
    array-length v10, p1

    .line 34
    const/16 v11, 0x10

    .line 35
    .line 36
    if-gt v9, v10, :cond_3

    .line 37
    .line 38
    const/4 v10, 0x4

    .line 39
    invoke-direct {p0, p1, v4, v10}, Lcom/dsh/mobile/VoicePcm;->ascii([BII)Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v10

    .line 43
    add-int/lit8 v12, v4, 0x4

    .line 44
    .line 45
    invoke-virtual {v0, v12}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 46
    .line 47
    .line 48
    move-result v12

    .line 49
    if-ltz v12, :cond_3

    .line 50
    .line 51
    array-length v13, p1

    .line 52
    if-gt v9, v13, :cond_3

    .line 53
    .line 54
    const-string v13, "fmt "

    .line 55
    .line 56
    invoke-static {v10, v13}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v13

    .line 60
    if-eqz v13, :cond_1

    .line 61
    .line 62
    if-lt v12, v11, :cond_0

    .line 63
    .line 64
    invoke-virtual {v0, v9}, Ljava/nio/ByteBuffer;->getShort(I)S

    .line 65
    .line 66
    .line 67
    move-result v5

    .line 68
    const v6, 0xffff

    .line 69
    .line 70
    .line 71
    and-int/2addr v5, v6

    .line 72
    add-int/lit8 v7, v4, 0xa

    .line 73
    .line 74
    invoke-virtual {v0, v7}, Ljava/nio/ByteBuffer;->getShort(I)S

    .line 75
    .line 76
    .line 77
    move-result v7

    .line 78
    and-int/2addr v7, v6

    .line 79
    add-int/lit8 v8, v4, 0xc

    .line 80
    .line 81
    invoke-virtual {v0, v8}, Ljava/nio/ByteBuffer;->getInt(I)I

    .line 82
    .line 83
    .line 84
    move-result v8

    .line 85
    add-int/lit8 v4, v4, 0x16

    .line 86
    .line 87
    invoke-virtual {v0, v4}, Ljava/nio/ByteBuffer;->getShort(I)S

    .line 88
    .line 89
    .line 90
    move-result v4

    .line 91
    and-int/2addr v4, v6

    .line 92
    move v6, v4

    .line 93
    goto :goto_1

    .line 94
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 95
    .line 96
    const-string p1, "WAV fmt \u5757\u635f\u574f"

    .line 97
    .line 98
    invoke-direct {p0, v2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 99
    .line 100
    .line 101
    throw p0

    .line 102
    :cond_1
    const-string v4, "data"

    .line 103
    .line 104
    invoke-static {v10, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 105
    .line 106
    .line 107
    move-result v4

    .line 108
    if-eqz v4, :cond_2

    .line 109
    .line 110
    array-length v1, p1

    .line 111
    sub-int/2addr v1, v9

    .line 112
    invoke-static {v12, v1}, Ljava/lang/Math;->min(II)I

    .line 113
    .line 114
    .line 115
    move-result v1

    .line 116
    move v3, v1

    .line 117
    move v1, v9

    .line 118
    :cond_2
    :goto_1
    add-int/2addr v9, v12

    .line 119
    and-int/lit8 v12, v12, 0x1

    .line 120
    .line 121
    add-int v4, v9, v12

    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_3
    if-ltz v1, :cond_5

    .line 125
    .line 126
    if-lez v3, :cond_5

    .line 127
    .line 128
    const/4 v0, 0x1

    .line 129
    if-ne v5, v0, :cond_4

    .line 130
    .line 131
    if-ne v6, v11, :cond_4

    .line 132
    .line 133
    if-ne v7, v0, :cond_4

    .line 134
    .line 135
    const/16 v0, 0x3e80

    .line 136
    .line 137
    if-ne v8, v0, :cond_4

    .line 138
    .line 139
    new-instance v2, Lcom/dsh/mobile/VoiceAudio;

    .line 140
    .line 141
    invoke-virtual {p0, p1, v1, v3}, Lcom/dsh/mobile/VoicePcm;->pcm16ToFloat([BII)[F

    .line 142
    .line 143
    .line 144
    move-result-object p0

    .line 145
    invoke-direct {v2, p0, v0}, Lcom/dsh/mobile/VoiceAudio;-><init>([FI)V

    .line 146
    .line 147
    .line 148
    return-object v2

    .line 149
    :cond_4
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 150
    .line 151
    const-string p1, "Hz/"

    .line 152
    .line 153
    const-string v0, "bit/"

    .line 154
    .line 155
    const-string v1, "\u53ea\u8ba4 16k/16bit/\u5355\u58f0\u9053 WAV\uff08\u5b9e\u9645 "

    .line 156
    .line 157
    invoke-static {v1, p1, v8, v6, v0}, Les2;->m(Ljava/lang/String;Ljava/lang/String;IILjava/lang/String;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    move-result-object p1

    .line 161
    const-string v0, "ch\uff09"

    .line 162
    .line 163
    invoke-static {p1, v7, v0}, Les2;->l(Ljava/lang/StringBuilder;ILjava/lang/String;)Ljava/lang/String;

    .line 164
    .line 165
    .line 166
    move-result-object p1

    .line 167
    invoke-direct {p0, v2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 168
    .line 169
    .line 170
    throw p0

    .line 171
    :cond_5
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 172
    .line 173
    const-string p1, "WAV \u6ca1\u6709 data \u5757"

    .line 174
    .line 175
    invoke-direct {p0, v2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 176
    .line 177
    .line 178
    throw p0

    .line 179
    :cond_6
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 180
    .line 181
    const-string p1, "WAV \u592a\u77ed"

    .line 182
    .line 183
    invoke-direct {p0, v2, p1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 184
    .line 185
    .line 186
    throw p0
.end method
