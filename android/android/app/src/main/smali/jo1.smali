.class public final Ljo1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lfd2;


# instance fields
.field public final synthetic W:Llo1;


# direct methods
.method public constructor <init>(Llo1;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Ljo1;->W:Llo1;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final v(Ltd2;JLm5;)V
    .locals 0

    .line 1
    sget p1, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 p2, 0x23

    .line 4
    .line 5
    if-lt p1, p2, :cond_1

    .line 6
    .line 7
    iget-object p1, p0, Ljo1;->W:Llo1;

    .line 8
    .line 9
    iget-object p2, p1, Llo1;->Z:Lv23;

    .line 10
    .line 11
    if-eqz p2, :cond_1

    .line 12
    .line 13
    iget-boolean p1, p1, Llo1;->b0:Z

    .line 14
    .line 15
    if-eqz p1, :cond_1

    .line 16
    .line 17
    iget-object p1, p0, Ljo1;->W:Llo1;

    .line 18
    .line 19
    iget-boolean p1, p1, Llo1;->c0:Z

    .line 20
    .line 21
    if-nez p1, :cond_1

    .line 22
    .line 23
    iget-object p1, p4, Lm5;->X:Ln5;

    .line 24
    .line 25
    invoke-static {}, Lb7;->f()Landroid/hardware/camera2/CaptureResult$Key;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    iget-object p1, p1, Ln5;->W:Landroid/hardware/camera2/CaptureResult;

    .line 36
    .line 37
    invoke-virtual {p1, p2}, Landroid/hardware/camera2/CaptureResult;->get(Landroid/hardware/camera2/CaptureResult$Key;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    check-cast p1, Ljava/lang/Integer;

    .line 42
    .line 43
    if-eqz p1, :cond_1

    .line 44
    .line 45
    iget-object p0, p0, Ljo1;->W:Llo1;

    .line 46
    .line 47
    invoke-virtual {p1}, Ljava/lang/Number;->intValue()I

    .line 48
    .line 49
    .line 50
    move-result p1

    .line 51
    iget-object p2, p0, Llo1;->e0:Lbu1;

    .line 52
    .line 53
    const/4 p3, 0x1

    .line 54
    if-eq p1, p3, :cond_0

    .line 55
    .line 56
    const/4 p3, 0x0

    .line 57
    :cond_0
    invoke-virtual {p0, p2, p3}, Llo1;->f(Lbu1;I)V

    .line 58
    .line 59
    .line 60
    :cond_1
    return-void
.end method
