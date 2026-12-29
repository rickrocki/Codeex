.class final Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lo43;


# instance fields
.field private zza:Z

.field private zzb:Z

.field private zzc:Lcr0;

.field private final zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;


# direct methods
.method public constructor <init>(Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput-boolean v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zza:Z

    .line 6
    .line 7
    iput-boolean v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 8
    .line 9
    iput-object p1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    .line 10
    .line 11
    return-void
.end method

.method private final zzb()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zza:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    const/4 v0, 0x1

    .line 6
    iput-boolean v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zza:Z

    .line 7
    .line 8
    return-void

    .line 9
    :cond_0
    new-instance p0, Llm0;

    .line 10
    .line 11
    const-string v0, "Cannot encode a second value in the ValueEncoderContext"

    .line 12
    .line 13
    invoke-direct {p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    throw p0
.end method


# virtual methods
.method public final add(D)Lo43;
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    .line 7
    .line 8
    iget-boolean v2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 9
    .line 10
    invoke-virtual {v0, v1, p1, p2, v2}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;->zza(Lcr0;DZ)Lex1;

    .line 11
    .line 12
    .line 13
    return-object p0
.end method

.method public final add(F)Lo43;
    .locals 3

    .line 14
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb()V

    iget-object v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    iget-object v1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    iget-boolean v2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 15
    invoke-virtual {v0, v1, p1, v2}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;->zzb(Lcr0;FZ)Lex1;

    return-object p0
.end method

.method public final add(I)Lo43;
    .locals 3

    .line 16
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb()V

    iget-object v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    iget-object v1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    iget-boolean v2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 17
    invoke-virtual {v0, v1, p1, v2}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;->zzd(Lcr0;IZ)Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    return-object p0
.end method

.method public final add(J)Lo43;
    .locals 3

    .line 18
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb()V

    iget-object v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    iget-object v1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    iget-boolean v2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 19
    invoke-virtual {v0, v1, p1, p2, v2}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;->zze(Lcr0;JZ)Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    return-object p0
.end method

.method public final add(Ljava/lang/String;)Lo43;
    .locals 3

    .line 20
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb()V

    iget-object v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    iget-object v1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    iget-boolean v2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 21
    invoke-virtual {v0, v1, p1, v2}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;->zzc(Lcr0;Ljava/lang/Object;Z)Lex1;

    return-object p0
.end method

.method public final add(Z)Lo43;
    .locals 3

    .line 22
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb()V

    iget-object v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    iget-object v1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    iget-boolean v2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 23
    invoke-virtual {v0, v1, p1, v2}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;->zzd(Lcr0;IZ)Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    return-object p0
.end method

.method public final add([B)Lo43;
    .locals 3

    .line 24
    invoke-direct {p0}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb()V

    iget-object v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzd:Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;

    iget-object v1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    iget-boolean v2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 25
    invoke-virtual {v0, v1, p1, v2}, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfg;->zzc(Lcr0;Ljava/lang/Object;Z)Lex1;

    return-object p0
.end method

.method public final zza(Lcr0;Z)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zza:Z

    .line 3
    .line 4
    iput-object p1, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzc:Lcr0;

    .line 5
    .line 6
    iput-boolean p2, p0, Lcom/google/android/gms/internal/mlkit_vision_barcode/zzfk;->zzb:Z

    .line 7
    .line 8
    return-void
.end method
