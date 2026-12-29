.class public final Lfo;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Les1;
.implements Le23;


# instance fields
.field public final W:Ljava/lang/String;

.field public final X:I

.field public final Y:Landroid/hardware/camera2/CameraExtensionCharacteristics;

.field public final Z:Lkotlin/Lazy;

.field public final a0:Lkotlin/Lazy;

.field public final b0:Lkotlin/Lazy;

.field public final c0:Lkotlin/Lazy;

.field public final d0:Lkotlin/Lazy;


# direct methods
.method public constructor <init>(Ljava/lang/String;ILandroid/hardware/camera2/CameraExtensionCharacteristics;)V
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
    iput-object p1, p0, Lfo;->W:Ljava/lang/String;

    .line 8
    .line 9
    iput p2, p0, Lfo;->X:I

    .line 10
    .line 11
    iput-object p3, p0, Lfo;->Y:Landroid/hardware/camera2/CameraExtensionCharacteristics;

    .line 12
    .line 13
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 14
    .line 15
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 16
    .line 17
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 18
    .line 19
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 20
    .line 21
    new-instance p1, Leo;

    .line 22
    .line 23
    const/4 p2, 0x0

    .line 24
    invoke-direct {p1, p0, p2}, Leo;-><init>(Lfo;B)V

    .line 25
    .line 26
    .line 27
    sget-object p2, Llk1;->X:Llk1;

    .line 28
    .line 29
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 30
    .line 31
    .line 32
    move-result-object p1

    .line 33
    iput-object p1, p0, Lfo;->Z:Lkotlin/Lazy;

    .line 34
    .line 35
    new-instance p1, Leo;

    .line 36
    .line 37
    const/4 p3, 0x1

    .line 38
    invoke-direct {p1, p0, p3}, Leo;-><init>(Lfo;B)V

    .line 39
    .line 40
    .line 41
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 42
    .line 43
    .line 44
    move-result-object p1

    .line 45
    iput-object p1, p0, Lfo;->a0:Lkotlin/Lazy;

    .line 46
    .line 47
    new-instance p1, Leo;

    .line 48
    .line 49
    const/4 p3, 0x2

    .line 50
    invoke-direct {p1, p0, p3}, Leo;-><init>(Lfo;B)V

    .line 51
    .line 52
    .line 53
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 54
    .line 55
    .line 56
    move-result-object p1

    .line 57
    iput-object p1, p0, Lfo;->b0:Lkotlin/Lazy;

    .line 58
    .line 59
    new-instance p1, Leo;

    .line 60
    .line 61
    const/4 p3, 0x3

    .line 62
    invoke-direct {p1, p0, p3}, Leo;-><init>(Lfo;B)V

    .line 63
    .line 64
    .line 65
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 66
    .line 67
    .line 68
    move-result-object p1

    .line 69
    iput-object p1, p0, Lfo;->c0:Lkotlin/Lazy;

    .line 70
    .line 71
    new-instance p1, Leo;

    .line 72
    .line 73
    const/4 p3, 0x4

    .line 74
    invoke-direct {p1, p0, p3}, Leo;-><init>(Lfo;B)V

    .line 75
    .line 76
    .line 77
    invoke-static {p2, p1}, Lhi3;->a(Llk1;Lsy0;)Lkotlin/Lazy;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    iput-object p1, p0, Lfo;->d0:Lkotlin/Lazy;

    .line 82
    .line 83
    return-void
.end method


# virtual methods
.method public final c(Ljava/lang/Class;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-static {}, Lw4;->n()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 6
    .line 7
    .line 8
    move-result p1

    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    iget-object p0, p0, Lfo;->Y:Landroid/hardware/camera2/CameraExtensionCharacteristics;

    .line 12
    .line 13
    return-object p0

    .line 14
    :cond_0
    const/4 p0, 0x0

    .line 15
    return-object p0
.end method
