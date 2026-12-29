.class public final Lk24;
.super Ltd3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:Lov2;


# direct methods
.method public constructor <init>(Lov2;)V
    .locals 1

    .line 1
    iput-object p1, p0, Lk24;->e:Lov2;

    .line 2
    .line 3
    const-string p1, "com.google.android.gms.common.api.internal.IStatusCallback"

    .line 4
    .line 5
    const/4 v0, 0x0

    .line 6
    invoke-direct {p0, p1, v0}, Ltd3;-><init>(Ljava/lang/String;B)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final d(ILandroid/os/Parcel;Landroid/os/Parcel;)Z
    .locals 1

    .line 1
    const/4 p3, 0x0

    .line 2
    const/4 v0, 0x1

    .line 3
    if-ne p1, v0, :cond_1

    .line 4
    .line 5
    sget-object p1, Lcom/google/android/gms/common/api/Status;->CREATOR:Landroid/os/Parcelable$Creator;

    .line 6
    .line 7
    invoke-static {p2, p1}, Lce3;->a(Landroid/os/Parcel;Landroid/os/Parcelable$Creator;)Landroid/os/Parcelable;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    check-cast p1, Lcom/google/android/gms/common/api/Status;

    .line 12
    .line 13
    invoke-static {p2}, Lce3;->b(Landroid/os/Parcel;)V

    .line 14
    .line 15
    .line 16
    sget-object p2, Lhg3;->k:Lmj3;

    .line 17
    .line 18
    const/4 p2, 0x0

    .line 19
    iget-object p0, p0, Lk24;->e:Lov2;

    .line 20
    .line 21
    invoke-static {p1, p2, p0}, Liy3;->b(Lcom/google/android/gms/common/api/Status;Ljava/lang/Object;Lov2;)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    if-nez p0, :cond_0

    .line 26
    .line 27
    sget-object p0, Lhg3;->l:Lcc;

    .line 28
    .line 29
    const-string p1, "The task is already complete."

    .line 30
    .line 31
    new-array p2, p3, [Ljava/lang/Object;

    .line 32
    .line 33
    invoke-virtual {p0, p1, p2}, Lcc;->q(Ljava/lang/String;[Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    return v0

    .line 37
    :cond_1
    return p3
.end method
